"""
Seed script for Qadam — Multi-Studio Gym Booking System.
Populates initial studios, scheduled workouts, and demo accounts without hardcoding secrets.
Run from the repository root with your virtual environment activated:
    python seed/seed_data.py
"""

import os
import sys
from datetime import datetime, timedelta
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = ROOT_DIR / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from passlib.context import CryptContext
from database import SessionLocal, engine
from models import Base, Studio, User, Workout

pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")


def get_seed_password() -> str:
    """Read demo account password from environment or generate an ephemeral local value."""
    return os.getenv("QADAM_SEED_PASSWORD") or os.urandom(12).hex()


def seed() -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_password = get_seed_password()
        hashed_pw = pwd_context.hash(seed_password)

        # 1. Demo Users (1 admin + 2 members)
        demo_users = [
            {
                "phone": "+77000000001",
                "full_name": "Qadam Studio Admin",
                "role": "admin",
                "subscription_active": True,
                "subscription_end": datetime.utcnow() + timedelta(days=90),
                "is_frozen": False,
                "qadam_visits": 25,
                "weekly_streak": 5,
            },
            {
                "phone": "+77000000002",
                "full_name": "Aruzhan K.",
                "role": "user",
                "subscription_active": True,
                "subscription_end": datetime.utcnow() + timedelta(days=30),
                "is_frozen": False,
                "qadam_visits": 18,
                "weekly_streak": 4,
            },
            {
                "phone": "+77000000003",
                "full_name": "Daniyar M.",
                "role": "user",
                "subscription_active": True,
                "subscription_end": datetime.utcnow() + timedelta(days=60),
                "is_frozen": False,
                "qadam_visits": 9,
                "weekly_streak": 2,
            },
        ]

        for u_data in demo_users:
            exists = db.query(User).filter(User.phone == u_data["phone"]).first()
            if not exists:
                db.add(User(password_hash=hashed_pw, **u_data))

        db.commit()

        # 2. Partner Studios
        studios_data = [
            {
                "name": "Qadam Gym Almaty",
                "category": "Gym",
                "address": "Abay Ave 44, Almaty",
                "description": "Full-equipped strength & functional training club.",
            },
            {
                "name": "Aura Yoga Space",
                "category": "Yoga",
                "address": "Baitursynov St 98, Almaty",
                "description": "Calm studio for Vinyasa, Hatha, and mobility sessions.",
            },
            {
                "name": "Nomad CrossFit Box",
                "category": "CrossFit",
                "address": "Satpayev St 22, Almaty",
                "description": "High-intensity WOD programming and metabolic conditioning.",
            },
            {
                "name": "Almaty Aqua Club",
                "category": "Swimming",
                "address": "Timiryazev St 42, Almaty",
                "description": "25-meter heated indoor lanes and guided swim classes.",
            },
        ]

        studio_map = {}
        for s_data in studios_data:
            studio = db.query(Studio).filter(Studio.name == s_data["name"]).first()
            if not studio:
                studio = Studio(**s_data)
                db.add(studio)
                db.commit()
                db.refresh(studio)
            studio_map[s_data["name"]] = studio

        # 3. Scheduled Workouts
        now = datetime.utcnow().replace(minute=0, second=0, microsecond=0)
        workouts_data = [
            {
                "studio_id": studio_map["Qadam Gym Almaty"].id,
                "title": "Functional Strength",
                "trainer": "Arman B.",
                "start_time": now + timedelta(hours=3),
                "max_spots": 16,
                "booked_spots": 5,
            },
            {
                "studio_id": studio_map["Aura Yoga Space"].id,
                "title": "Vinyasa Flow",
                "trainer": "Madina S.",
                "start_time": now + timedelta(hours=5),
                "max_spots": 12,
                "booked_spots": 9,
            },
            {
                "studio_id": studio_map["Nomad CrossFit Box"].id,
                "title": "WOD Endurance",
                "trainer": "Timur K.",
                "start_time": now + timedelta(days=1, hours=2),
                "max_spots": 16,
                "booked_spots": 15,
            },
            {
                "studio_id": studio_map["Almaty Aqua Club"].id,
                "title": "Morning Swim",
                "trainer": "Elena V.",
                "start_time": now + timedelta(days=1, hours=4),
                "max_spots": 10,
                "booked_spots": 2,
            },
        ]

        for w_data in workouts_data:
            exists = (
                db.query(Workout)
                .filter(
                    Workout.studio_id == w_data["studio_id"],
                    Workout.title == w_data["title"],
                )
                .first()
            )
            if not exists:
                db.add(Workout(**w_data))

        db.commit()
        print("Seed completed successfully.")
        if not os.getenv("QADAM_SEED_PASSWORD"):
            print("Note: Set QADAM_SEED_PASSWORD in your local .env if you want a custom demo password.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
