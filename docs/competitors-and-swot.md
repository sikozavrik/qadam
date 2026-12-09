# Competitors and SWOT — Qadam

> Competitor facts below are kept at a general level on purpose. Before submitting, check each row on the competitor's own website or app store page and adjust the wording if it is not accurate.

## 1. Competitor analysis

| Competitor | What they do well | Weak points (for our use case) | How Qadam is different |
|------------|-------------------|--------------------------------|------------------------|
| **1Fit** — Kazakhstan-born subscription for many gyms and studios (it has an Almaty page) | One subscription for many partner venues; already known on the local market. | Focus is on access to partner venues; no visit-streak / level / badge system that rewards regular training. *(verify)* | Booking with row locking for the last spot, single-use QR check-in and **Qadam Streak** with levels, badges and Top-10. |
| **Hero's Journey**-type gamified fitness apps *(a category; confirm the exact product you mean)* | Game-like progress, levels and motivation. | Usually track personal workouts and are not tied to booking classes in independent studios. *(verify)* | Gamification is tied to **verified** visits: +1 qadam only after a QR check-in at a real studio. |
| **Strava** | Strong social features, activity feed, leaderboards and streaks. | Built around outdoor GPS activities (running, cycling), not indoor class booking or studio check-in. | Brings leaderboard and streak ideas into indoor studio classes with a unified pass and QR entry. |

## 2. SWOT analysis

### Strengths
- One pass for several sport categories (Gym, Yoga, CrossFit, Swimming).
- **Concurrency-safe booking**: PostgreSQL `SELECT ... FOR UPDATE` plus `CHECK (booked_spots <= max_spots)`.
- **Single-use QR check-in** (`confirmed` → `visited`) prevents sharing one code.
- **Qadam Streak** gamification ("1 qadam алға") with levels, badges and Top-10.
- Passwords hashed with `pbkdf2_sha256`; only `card_last4` is stored.
- Redis schedule cache with automatic fallback to in-memory cache, so the demo runs even without Redis.
- Multi-language UI and an admin panel with full CRUD.

### Weaknesses
- Card payment is a **simulation**, not a real payment gateway.
- Client-side session instead of short-lived JWT + refresh tokens.
- Reminders are shown in the app / console, not by SMS or push.
- Few demo studios; no real partner data yet.
- Small automated test suite compared with a production system.

### Opportunities
- Partnerships with independent boutique studios and university gyms in Almaty.
- Student and corporate wellness packages.
- Real payment provider, JWT authentication, Telegram / SMS reminders as next steps.
- Integration with step-counter data (Apple Health / Google Fit) in the future.

### Threats
- Established subscription services such as 1Fit may add similar features.
- Studios may be slow to keep schedules up to date, causing mismatched slots.
- Payment security and personal-data requirements become stricter with real money.
- Users may lose interest if streak rewards are not meaningful.
