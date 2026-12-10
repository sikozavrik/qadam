# Qadam — Multi-Studio Gym Booking System

- **Lecture / Practice Time:** Thursday, 14:00 (Week 15 Defense)
- **Group Number & Name:** Group No. 2 — Information Systems (IIS)
- **Team Number:** Team 2
- **Project Name:** Qadam — Multi-Studio Gym Booking System
- **Repository:** https://github.com/sikozavrik/qadam

## Team Contributions

| Student ID | GitHub Username | Contribution |
| :--- | :--- | :--- |
| `25B150373` | `sikozavrik` | Repository setup and safety: `.gitignore`, `.env.example`, `README.md`, `AI_USAGE.md`; database connection from environment (`backend/database.py`); demo data (`seed/seed_data.py`, `seed/seed_data.sql`) |
| `25B150367` | `Aydddon` | Backend API and data model: `backend/models.py` (tables, `CHECK` rule, partial unique index) and `backend/main.py` (auth, booking with `SELECT ... FOR UPDATE`, cancel, freeze, single-use QR check-in, leaderboard, Qadam Streak stats, admin stats) |
| `25B150375` | `symbat07s-art` | Frontend (`frontend/`): React + Vite + Tailwind interface, studio cards and filters, client-side search, `Qadam Streak` screen, client-side Luhn / expiry checks, EN / RU language switcher, admin screens |
| `25B152276` | `iskomade` | Qadam+ prototype (`backend/qadam_upgrades.py`), QR panel (`frontend/src/components/UpgradesPanel.jsx`), `pytest` tests (`backend/test_upgrades.py`), `backend/requirements.txt`, `docs/` |

---

## What the System Does

**Qadam** is a multi-studio fitness booking web application. Members discover partner studios (`Gym`, `Yoga`, `CrossFit`, `Swimming`), book workout slots safely under concurrent load, buy a subscription with a (simulated) card payment, check in with a single-use QR code and build consistency with `Qadam Streak` (`1 qadam алға`).

### Key Capabilities
- **Authentication:** registration and login with `passlib` (`pbkdf2_sha256`) password hashing; roles `user` and `admin` (the role is always `user` on registration).
- **Concurrency-safe booking:** the workout row is locked with `SELECT ... FOR UPDATE`; the database also has a `CHECK` rule (`booked_spots <= max_spots`) and a partial unique index against duplicate active bookings.
- **Subscription and card payment (simulated):** Luhn and expiry checks on the client and on the server; only `card_last4` is stored (no full number, no CVV); freeze / unfreeze.
- **Single-use QR check-in:** unique `QADAM-...` booking code, QR image generated in the browser, status `confirmed` → `visited`.
- **Qadam Streak:** verified visits give +1 qadam, weekly streak, levels, badges and a Top-10 leaderboard.
- **Schedule cache and reminders:** Redis cache with automatic in-memory fallback; a background worker writes workout reminders to the server console and an in-app list (no SMS / push in this MVP).

### Known MVP limits
- The payment is a simulation (no bank connection).
- The login session is stored on the client (no JWT / refresh tokens); the admin role is checked in the interface, not yet on every API endpoint.
- `backend/qadam_upgrades.py` is a stand-alone prototype and is not mounted in the app; the working endpoints are in `backend/main.py`.

---

## Demo Components Status

| Component | Status | Implementation Details |
| :--- | :--- | :--- |
| **5+ Core Functions** | **Works** | Registration / login, studio catalog with category filters, booking and cancel with row locking, subscription (card payment, freeze), single-use QR check-in, `Qadam Streak` and Top-10, schedule cache and reminders |
| **Multi-language Support** | **Works** | English / Russian switcher (EN / RU) across navigation, catalog, workouts, profile, progress and admin screens; choice is remembered in the browser |
| **Search Function** | **Works** | Client-side, case-insensitive search across studios, workouts and the user's bookings, with an empty-state message |
| **Admin Panel** | **Partly** | Admin tab with live metrics, single-use QR check-in and forms to create studios and workouts. Update / delete are not implemented yet; endpoints are not yet protected by role on the server |

---

## Repository Structure

```text
qadam/
├── README.md                  # Project metadata, team contributions, how to run, component statuses
├── AI_USAGE.md                # AI tools used, tasks, and human verification
├── .env.example               # Environment variable template (no real credentials)
├── .gitignore                 # Excludes node_modules, __pycache__, venv, .env, build artifacts
├── docs/                      # Aim, objectives, competitors, SWOT, Use-Case and ER diagrams
├── seed/                      # seed_data.py (studios, workouts, demo users), seed_data.sql (studios, workouts)
├── backend/                   # FastAPI server, SQLAlchemy models, cache, reminders, pytest tests
└── frontend/                  # React + Vite + Tailwind CSS single-page application
```

---

## How to Run the Project

### Prerequisites
- Python 3.12+
- Node.js 20+ and npm
- PostgreSQL 16 or 18
- Redis 7+ *(optional — the backend falls back to an in-memory cache)*

### 1. Clone and configure environment
```bash
git clone https://github.com/sikozavrik/qadam.git
cd qadam
cp .env.example .env
# Edit .env: put your local PostgreSQL user/password into DATABASE_URL
# (credentials live only in .env, which Git ignores)
```
Create an empty database (for example `qadam_db`) in PostgreSQL / pgAdmin first.

### 2. Start the backend (FastAPI)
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
The first start creates the tables. API: `http://127.0.0.1:8000` (Swagger: `http://127.0.0.1:8000/docs`).

*Existing database from an older version?* Run `backend/migrate_constraints.sql` once in pgAdmin to add the `CHECK` rule and the unique index.

### 3. Seed demo data
In a second terminal, from the repository root with the virtual environment active:
```bash
# optional: choose the demo password (otherwise a random one is generated and printed)
# Windows (PowerShell): $env:QADAM_SEED_PASSWORD="your_demo_password"
# macOS/Linux:          export QADAM_SEED_PASSWORD=your_demo_password
python seed/seed_data.py
```
Alternatively run `seed/seed_data.sql` in pgAdmin for studios and workouts only.

### 4. Start the frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### 5. Run the tests
```bash
cd backend
pytest -q
```
The last-spot concurrency test runs only on PostgreSQL.

---

## Demo Accounts
After `python seed/seed_data.py`:

| Role | Phone | Password |
| :--- | :--- | :--- |
| Admin | `+77770000000` | value of `QADAM_SEED_PASSWORD` |
| Member | `+77011112233` | value of `QADAM_SEED_PASSWORD` |
| Member | `+77059998877` | value of `QADAM_SEED_PASSWORD` |

No password is stored in the repository. You can also register a new account in the UI.
