# AI_USAGE.md — Qadam (Multi-Studio Gym Booking System)

Team 2 · Introduction to Information Systems · Final project

This file states honestly which AI tools we used, for what, and what we checked, changed or rejected. AI helped us draft and speed up work; it did not replace our own testing and decisions.

## 1. Principles

- AI is a **helper for drafts, debugging ideas, refactoring and documentation**. Architecture choices, security rules, database constraints, testing and the final code in `main` are our own decisions.
- We **do not trust generated code until we run it**: endpoints in Swagger (`/docs`), database rules in pgAdmin, and automatic tests with `pytest`.
- We do not put real passwords, API keys, tokens or full card data in the repository. Demo accounts and test card numbers are fake and only for local demo.
- Every team member commits from their own GitHub account and can explain the code in their own area.

## 2. AI tools used

| Tool | Used for |
|------|----------|
| **Claude** (Anthropic) | Drafts of FastAPI / SQLAlchemy code, locking and constraint syntax, debugging explanations, React + Tailwind layout ideas, drafts of `docs/`, `README.md`, and the group and individual report text. |
| **Gemini** (Google) | Second opinion on code and error messages, UI wording, and test case ideas. |

We did not use any other AI service or plugin. <!-- CONFIRM: add any other tool a member used (e.g. Copilot, ChatGPT) or remove this sentence -->

## 3. Usage by team member and component

| Member | Area | How AI helped | What we checked or changed by hand |
|--------|------|---------------|-------------------------------------|
| **Sabyrkhan Serik** (`25B150373`, `sikozavrik`) | PostgreSQL schema, `SELECT ... FOR UPDATE`, `CHECK`, partial unique index, `pbkdf2_sha256` hashing, repo structure, `.gitignore`, `.env.example`, `seed/`, `README.md`, integration | Syntax for `.with_for_update()`, the partial unique index SQL, passlib `CryptContext`, `UserOut` schema, first drafts of ignore rules and README. | Ran two simultaneous bookings for the last spot; tried invalid inserts in pgAdmin (too many spots, duplicate active booking); added checks for frozen / expired subscription and past workouts; checked that `password_hash` is never in responses; replaced any real-looking values in `.env.example` and `seed/` with placeholders. |
| **Kumarkyzy Aidana** (`25B150367`, `Aydddon`) | FastAPI endpoints, booking / cancel / subscription freeze, single-use QR check-in (`confirmed` → `visited`), leaderboard, stats, search, frontend action handlers | Draft route signatures, query filters, status-transition logic, `fetch` wrappers. | Tested check-in twice with the same code (second must return 400); checked that cancel lowers `booked_spots` safely and cannot cancel a visited booking; added clear 404 / 400 messages; fixed `toggleFreeze` so an error response does not overwrite the user state. |
| **Serikova Symbat** (`25B150375`, `symbat07s-art`) | React + Vite + Tailwind UI/UX, dark interface, studio cards and filters, Qadam Streak / badges / leaderboard screens, client Luhn and expiry check, EN/RU switcher | Layout and Tailwind class drafts, streak level structure, a standard Luhn helper, translation drafts. | Moved `UpgradesPanel` out of `<nav>` to fix the broken header; changed streak thresholds and slogan wording; added card-number spacing and `MM/YY` masking; checked every screen in both EN and RU. |
| **Kuandyk Omirzhan** (`25B152276`, `omirzhank`) | Redis schedule cache with TTL / invalidation and in-memory fallback, workout reminders, simulated card payment endpoint, upgrades / QR panel, `pytest` tests (`test_upgrades.py`), documentation | Redis helper functions, payment schema and Luhn logic, test structure. | Added fallback so the server starts without Redis; fixed `NameError` caused by `include_router` placed before `app = FastAPI(...)`; made the server reject bad card / expiry even if the client check is skipped; made sure only `card_last4` is stored; extended tests (invalid card, expired date, cache invalidation, duplicate QR). |

<!-- CONFIRM: each member should read their own row and edit it so it is exactly true for them -->

## 4. What we checked, fixed or rejected

These are cases where AI output was wrong, incomplete or unsafe, and a person corrected it.

| # | Problem found in AI output | What we did |
|---|----------------------------|-------------|
| 1 | **Race condition.** An AI-drafted booking function checked free spots and then updated them without a lock, so two users could take the last spot. | Reproduced it with two simultaneous requests, then added `.with_for_update()` and a `CHECK (booked_spots <= max_spots)` rule. |
| 2 | **Languages.** Some drafts (report text, docs) mentioned Kazakh. The product supports **EN and RU only**. | Removed every claim about other languages from the README, `docs/` and reports. |
| 3 | **Identifiers and handles.** Generated text had placeholder or wrong Student IDs and a wrong GitHub username for one member. | Replaced them with the real IDs (`25B...`) and handles (for example `omirzhank`) from the repository and the course list. |
| 4 | **Links and line numbers.** Generated evidence links pointed to whole folders or `main`, not to the exact file and lines. | Replaced them with real file paths, line ranges (`#L..-L..`) and commit links created from our own accounts. |
| 5 | **Repository hygiene.** `node_modules` and cache folders ended up in the repository, and a `.env` style file is easy to commit by mistake. | Added correct `.gitignore`, removed tracked `node_modules`, `venv`, `__pycache__` and `.pytest_cache`, kept only safe placeholders in `.env.example` and `seed/`. |
| 6 | **File names.** AI suggested names without the expected extension or in a different style. | Fixed to `README.md`, `.gitignore`, `.env.example`, `AI_USAGE.md` and a proper `.sql` / `.py` seed file. |
| 7 | **Competitor claims.** Draft competitor weaknesses were written confidently without a source. | Marked them for checking and rewrote them only after reading each competitor's own page. |
| 8 | **Startup crash.** AI-integrated code registered a router before the app object existed (`NameError`). | Moved the registration below the FastAPI app and CORS setup. |
| 9 | **Layout bug.** AI placed the upgrades panel inside the navigation bar. | Moved it into `<main>` under its own tab and restyled it for the dark theme. |
| 10 | **Sensitive data.** Draft examples could include full card numbers. | Kept only the standard fake test card for the local demo and stored only `card_last4`. |

<!-- CONFIRM: delete any row above that did not really happen to your team; keep only true items -->

### How we verified

- **Database rules:** invalid inserts in pgAdmin were rejected.
- **API and booking:** Swagger plus two parallel requests for the last spot (one 200, one 400).
- **QR check-in:** the same code used twice (first OK, second 400).
- **Payments:** wrong Luhn digits, expired date, and a valid test card.
- **Cache:** two schedule calls (MISS then HIT), a booking clears the cache, server starts with Redis stopped.
- **UI:** every tab checked in both languages; search with upper / lower case and unknown words.
- **Automatic tests:** `pytest` in `backend/` (`test_upgrades.py`).

## 5. Limitations and risks of AI help

- AI can **invent** function names, file paths, line numbers, library behavior or facts about competitors. We checked these against the real repository and official pages.
- AI can use **outdated assumptions** about library versions; we ran everything on our own setup (Python 3.12+, Node 20+, PostgreSQL 16/18).
- AI-written code can look correct but miss edge cases (expired or frozen subscription, past workouts, errors from the API). Manual review and tests were needed.
- AI text can sound more confident than the project really is. Our known limits are written in the README: the card payment is **simulated**, the session is stored on the client (no JWT yet), and reminders are shown in the app or console, not by SMS or push.
- Because of these risks, we prepared a **backup demo video** and tested the demo flow before the defense.
