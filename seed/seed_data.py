"""
Seed script for Qadam. Creates demo studios, workouts, users and past visits.
Run from the repository root (DATABASE_URL must be set in .env):
    python seed/seed_data.py
Password for all demo accounts: env QADAM_SEED_PASSWORD (never hardcoded);
if it is not set, a random one is generated and printed once.
"""
import os
import secrets
import sys
import uuid
from datetime import datetime, timedelta
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))

from passlib.context import CryptContext
from database import SessionLocal, engine
from models import Base, Booking, Studio, User, Workout

pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

STUDIOS = [
    ("Qadam Gym Almaty", "Gym", "Abay Ave 44, Almaty", "Full-equipped strength & functional training club."),
    ("Aura Yoga Space", "Yoga", "Baitursynov St 98, Almaty", "Calm studio for Vinyasa, Hatha and mobility."),
    ("Nomad CrossFit Box", "CrossFit", "Satpayev St 22, Almaty", "High-intensity WOD and conditioning."),
    ("Almaty Aqua Club", "Swimming", "Timiryazev St 42, Almaty", "25 m heated indoor lanes and swim classes."),
]
# (studio, title, trainer_name, hours_from_now, max_spots, booked_spots)
WORKOUTS = [
    ("Qadam Gym Almaty", "Functional Strength", "Arman B.", 3, 16, 5),
    ("Aura Yoga Space", "Vinyasa Flow", "Madina S.", 5, 12, 9),
    ("Nomad CrossFit Box", "WOD Endurance", "Timur K.", 26, 16, 15),
    ("Almaty Aqua Club", "Morning Swim", "Elena V.", 28, 10, 2),
    ("Qadam Gym Almaty", "Last Spot Demo", "Arman B.", 6, 5, 4),  # 1 spot left: for the concurrency demo
]
USERS = [  # phone, name, role, subscription_days
    ("+77770000000", "Qadam Admin", "admin", 365),
    ("+77011112233", "Demo Member", "user", 30),
    ("+77059998877", "Test Member", "user", 30),
]


def seed():
    password = os.getenv("QADAM_SEED_PASSWORD")
    generated = not password
    if generated:
        password = secrets.token_urlsafe(9)
    hashed = pwd_context.hash(password)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        users = {}
        for phone, name, role, days in USERS:
            u = db.query(User).filter(User.phone == phone).first()
            if not u:
                u = User(phone=phone, full_name=name, role=role, password_hash=hashed,
                         subscription_active=True, subscription_until=datetime.utcnow() + timedelta(days=days))
                db.add(u)
            users[phone] = u
        studios = {}
        for name, cat, addr, desc in STUDIOS:
            s = db.query(Studio).filter(Studio.name == name).first()
            if not s:
                s = Studio(name=name, category=cat, address=addr, description=desc)
                db.add(s)
            studios[name] = s
        db.flush()
        now = datetime.utcnow().replace(minute=0, second=0, microsecond=0)
        first_workout = None
        for sname, title, trainer, hrs, mx, bk in WORKOUTS:
            w = db.query(Workout).filter(Workout.studio_id == studios[sname].id, Workout.title == title).first()
            if not w:
                w = Workout(studio_id=studios[sname].id, title=title, trainer_name=trainer,
                            start_time=now + timedelta(hours=hrs), max_spots=mx, booked_spots=bk)
                db.add(w)
            first_workout = first_workout or w
        db.flush()
        # past visited bookings (one per week) so Streak / leaderboard are not empty
        demo = users["+77011112233"]
        if not db.query(Booking).filter(Booking.user_id == demo.id).first():
            for weeks_ago in (1, 2, 3):
                past = Workout(studio_id=studios["Qadam Gym Almaty"].id, title="Past session",
                               trainer_name="Arman B.", start_time=now - timedelta(weeks=weeks_ago),
                               max_spots=16, booked_spots=1)
                db.add(past)
                db.flush()
                db.add(Booking(user_id=demo.id, workout_id=past.id, status="visited",
                               qr_code=f"QADAM-{uuid.uuid4().hex[:8].upper()}"))
        db.commit()
        print("Seed completed. Admin: +77770000000, members: +77011112233, +77059998877")
        if generated:
            print(f"QADAM_SEED_PASSWORD not set -> generated password for demo accounts: {password}")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
