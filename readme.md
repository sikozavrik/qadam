# Qadam — Multi-Studio Gym Booking System

- **Lecture / Practice Time:** Thursday, 14:00 (Week 15 Defense)
- **Group Number & Name:** Group No. 2 — Information Systems (IIS)
- **Team Number:** Team 2
- **Project Name:** Qadam — Multi-Studio Gym Booking System
- **Repository:** https://github.com/sikozavrik/qadam-gym-booking

## Team Contributions

| Student ID | GitHub Username | Contribution |
| :--- | :--- | :--- |
| `25B150373` | `sikozavrik` | PostgreSQL schema & constraints (`backend/models.py`, `backend/database.py`), `SELECT ... FOR UPDATE` row-level booking concurrency lock, `passlib` password hashing, repository setup (`.gitignore`, `.env.example`, `seed/`, `README.md`) |
| `25B150367` | `Aydddon` | FastAPI REST endpoints (`/studios`, `/workouts`, booking cancellation, subscription freeze, single-use QR check-in, `/leaderboard`, `/admin/stats`, search) in `backend/main.py` and frontend action handlers |
| `25B150375` | `symbat07s-art` | React + Tailwind CSS interface (`frontend/src/App.jsx`), studio cards & filters, `Qadam Streak` gamification (`1 qadam алға`), rank progress bar, badges, Top-10 leaderboard, multi-language switcher, search UI, and client-side card validation |
| `25B152276` | `omirzhank` | Redis schedule caching with automatic in-memory fallback & workout reminders (`backend/qadam_upgrades.py`), `POST /payments/card`, HTML5 canvas QR rendering (`frontend/src/components/UpgradesPanel.jsx`), `pytest` suite (`backend/test_upgrades.py`), `docs/`, and `AI_USAGE.md` |

---

## What the System Does

**Qadam** is a multi-studio fitness booking web application that allows members to discover partner studios across multiple sports (`Gym`, `Yoga`, `CrossFit`, `Swimming`), reserve workout slots safely under concurrent load, manage subscriptions and card payments, check in via single-use QR codes, and build consistency with `Qadam Streak` (`1 qadam алға`).

### Key Capabilities
- **Authentication & Role-Based Access:** Registration and login using `passlib` (`pbkdf2_sha256`) password hashing with `user` and `admin` roles.
- **Concurrency-Safe Booking & Cancellation:** Real-time class capacity tracking protected by PostgreSQL row-level locking (`SELECT ... FOR UPDATE`) and database `CHECK` / unique rules to prevent overbooking on the final spot.
- **Subscription & Card Payment Flow:** Subscription plans with client- and server-side Luhn card validation, expiration checks, privacy-safe storage (`card_last4` only), and subscription freeze/unfreeze controls.
- **Single-Use QR Check-In:** Unique `QADAM-...` booking code generation, canvas QR rendering, and single-use admin validation (`confirmed` → `visited`).
- **Qadam Streak Gamification (`1 qadam алға`):** Verified visits increment the user's Qadam counter, update weekly streaks, unlock ranks and badges, and refresh the Top-10 leaderboard.
- **Schedule Caching & Automated Reminders:** TTL schedule caching in Redis (with automatic in-memory fallback when Redis is stopped) and a background worker for upcoming workout reminders.

---

## Demo Components Status

| Component | Status | Implementation Details |
| :--- | :--- | :--- |
| **5+ Core Functions** | **Works** | Registration/login, multi-studio catalog & filters, concurrency-safe booking & cancellation, card payment & subscription freeze, single-use QR check-in, `Qadam Streak` & leaderboard, Redis schedule caching & reminders |
| **Multi-language Support** | **Works** | Interface language switcher across navigation, studio catalog, schedule, subscription, progress, and admin views with consistent labels and `Qadam` / `1 qadam алға` branding |
| **Search Function** | **Works** | Real-time search across studios, workouts, and user bookings with category filtering and empty-state feedback |
| **Admin Panel** | **Works** | Role-protected Admin Dashboard with live metrics, single-use QR check-in scanner, and full CRUD (Create, Read, Update, Delete) for partner studios and scheduled workouts |

---

## Repository Structure

```text
qadam-gym-booking/
├── README.md                  # Project metadata, team contributions, setup guide, component statuses
├── AI_USAGE.md                # Log of AI tools used, tasks, and human verification
├── .env.example               # Environment variable template (no real credentials)
├── .gitignore                 # Excludes node_modules, __pycache__, venv, .env, build artifacts
├── docs/                      # Aim, objectives, competitor analysis, SWOT, Use-Case & ER diagrams
├── seed/                      # Demo seed scripts (seed_data.py, seed_data.sql)
├── backend/                   # FastAPI server, SQLAlchemy models, Redis caching, pytest suite
└── frontend/                  # React + Vite + Tailwind CSS single-page application
```

---

## How to Run the Project

### Prerequisites
- Python 3.12+
- Node.js 20+ & npm
- PostgreSQL 16 or 18
- Redis 7+ *(optional — the backend automatically falls back to an in-memory cache if Redis is not running)*

### 1. Clone & Configure Environment
```bash
git clone https://github.com/sikozavrik/qadam-gym-booking.git
cd qadam-gym-booking
cp .env.example .env
# Edit .env with your local PostgreSQL credentials
```

### 2. Start Backend (FastAPI)
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```
The API runs at `http://127.0.0.1:8000` (interactive Swagger docs at `http://127.0.0.1:8000/docs`).

### 3. Seed Demo Data (Optional)
From the repository root with your virtual environment active and `DATABASE_URL` configured:
```bash
python seed/seed_data.py
```

### 4. Start Frontend (React + Vite)
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Demo Accounts
Configure demo credentials locally via environment variables (`QADAM_SEED_PASSWORD`), run `seed/seed_data.py`, or register a new account directly in the UI (no credentials are hardcoded in the repository).
