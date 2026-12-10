"""Tests for Qadam+ endpoints (payment, schedule cache, QR check-in) and booking rules.
Run: cd backend && pytest -q   (needs DATABASE_URL; use a throw-away DB, tests create their own users)."""
import threading
import uuid
from datetime import datetime, timedelta

from fastapi.testclient import TestClient

import models
from database import SessionLocal
from main import app

client = TestClient(app)
CARD = {"card_number": "4111111111111111", "expiry": "12/30", "cvv": "123", "plan_months": 1}


def new_user():
    phone = "+7" + str(uuid.uuid4().int)[:10]
    r = client.post("/auth/register", json={"full_name": "Test User", "phone": phone, "password": "x" * 8})
    assert r.status_code == 200
    return phone, r.json()["id"]


def pay(phone, **over):
    return client.post("/payments/card", json={"phone": phone, **CARD, **over})


def test_card_payment_activates_subscription():
    phone, uid = new_user()
    res = pay(phone)
    assert res.status_code == 200
    body = res.json()
    assert body["payment"]["status"] == "paid" and body["payment"]["amount_kzt"] == 14990
    assert client.get(f"/users/{uid}").json()["subscription_active"] is True
    hist = client.get(f"/users/{uid}/payments").json()
    assert hist[0]["card_last4"] == "1111" and "card_number" not in hist[0]


def test_card_validation_rejected():
    phone, _ = new_user()
    assert pay(phone, card_number="4111111111111112").status_code == 400   # Luhn
    assert pay(phone, expiry="01/20").status_code == 400                   # expired
    assert pay(phone, cvv="1").status_code == 400
    assert pay("+70000000000").status_code == 404                           # unknown user


def test_schedule_cache_second_call_from_cache():
    client.get("/studios/schedule")
    assert client.get("/studios/schedule").json()["source"] in ("redis", "memory")


def test_reminders_endpoint():
    assert client.get("/reminders/upcoming").status_code == 200


def test_qr_checkin_single_use():
    phone, _ = new_user()
    assert client.post("/bookings/with-qr", json={"phone": phone}).status_code == 403  # no subscription
    pay(phone)
    created = client.post("/bookings/with-qr", json={"phone": phone, "studio": "Test Studio", "workout": "Yoga", "minutes_until_start": 45})
    assert created.status_code == 200
    qr = created.json()["qr_code"]
    assert client.post("/checkin/qr", json={"qr_code": qr}).status_code == 200
    assert client.post("/checkin/qr", json={"qr_code": qr}).status_code == 400


def _workout(max_spots, booked):
    db = SessionLocal()
    st = models.Studio(name="T-" + uuid.uuid4().hex[:6], category="Gym", address="x")
    db.add(st); db.flush()
    w = models.Workout(studio_id=st.id, title="T", trainer_name="t", start_time=datetime.utcnow() + timedelta(hours=5),
                       max_spots=max_spots, booked_spots=booked)
    db.add(w); db.commit(); wid = w.id; db.close()
    return wid


def test_no_duplicate_booking():
    phone, uid = new_user(); pay(phone)
    wid = _workout(10, 0)
    assert client.post("/bookings", json={"user_id": uid, "workout_id": wid}).status_code == 200
    assert client.post("/bookings", json={"user_id": uid, "workout_id": wid}).status_code == 400


def test_cancel_frees_spot():
    phone, uid = new_user(); pay(phone)
    wid = _workout(1, 0)
    b = client.post("/bookings", json={"user_id": uid, "workout_id": wid}).json()
    assert client.post(f"/bookings/{b['id']}/cancel").status_code == 200
    w = [x for x in client.get("/workouts").json() if x["id"] == wid][0]
    assert w["booked_spots"] == 0


def test_last_spot_race_only_one_wins():
    """Needs PostgreSQL (SELECT ... FOR UPDATE). On SQLite the lock is a no-op, so skip."""
    import pytest
    from database import engine
    if engine.dialect.name != "postgresql":
        pytest.skip("row locking needs PostgreSQL")
    users = []
    for _ in range(6):
        p, uid = new_user(); pay(p); users.append(uid)
    wid = _workout(1, 0)
    codes = []
    def go(uid):
        c = TestClient(app)
        codes.append(c.post("/bookings", json={"user_id": uid, "workout_id": wid}).status_code)
    ts = [threading.Thread(target=go, args=(u,)) for u in users]
    [t.start() for t in ts]; [t.join() for t in ts]
    assert codes.count(200) == 1 and codes.count(400) == 5


# ---------------- admin: role check + CRUD ----------------
def make_admin():
    db = SessionLocal()
    u = models.User(full_name="Test Admin", phone="+7" + str(uuid.uuid4().int)[:10], password_hash="x", role="admin")
    db.add(u); db.commit(); uid = u.id; db.close()
    return {"X-User-Id": str(uid)}


def test_admin_endpoints_reject_non_admin():
    _, uid = new_user()
    body = {"name": "S", "category": "Gym", "address": "a"}
    assert client.post("/studios", json=body).status_code == 403                                  # no header
    assert client.post("/studios", json=body, headers={"X-User-Id": str(uid)}).status_code == 403  # normal user
    assert client.get("/admin/stats", headers={"X-User-Id": str(uid)}).status_code == 403


def test_admin_crud_studio_and_workout():
    h = make_admin()
    s = client.post("/studios", json={"name": "CRUD Studio", "category": "Gym", "address": "a"}, headers=h)
    assert s.status_code == 200
    sid = s.json()["id"]
    up = client.put(f"/studios/{sid}", json={"name": "CRUD Studio 2", "category": "Yoga", "address": "b"}, headers=h)
    assert up.status_code == 200 and up.json()["name"] == "CRUD Studio 2"
    start = (datetime.utcnow() + timedelta(days=1)).isoformat()
    w = client.post("/workouts", json={"studio_id": sid, "title": "W", "trainer_name": "T", "start_time": start, "max_spots": 5}, headers=h)
    assert w.status_code == 200
    wid = w.json()["id"]
    assert client.put(f"/workouts/{wid}", json={"title": "W2", "trainer_name": "T", "start_time": start, "max_spots": 8}, headers=h).json()["max_spots"] == 8
    assert client.delete(f"/workouts/{wid}", headers=h).status_code == 200
    assert client.delete(f"/studios/{sid}", headers=h).status_code == 200
    assert client.delete(f"/studios/{sid}", headers=h).status_code == 404
    assert client.delete(f"/studios/{sid}").status_code == 403


def test_workout_capacity_cannot_go_below_booked():
    h = make_admin()
    phone, uid = new_user(); pay(phone)
    wid = _workout(5, 0)
    client.post("/bookings", json={"user_id": uid, "workout_id": wid})
    start = (datetime.utcnow() + timedelta(days=1)).isoformat()
    r = client.put(f"/workouts/{wid}", json={"title": "T", "trainer_name": "t", "start_time": start, "max_spots": 0}, headers=h)
    assert r.status_code == 400
