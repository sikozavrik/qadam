# Aim and Objectives — Qadam (Multi-Studio Gym Booking System)

## 1. Problem statement

**People who train in Almaty.** Someone who wants to try several sports (gym, yoga, CrossFit, swimming) has to buy a separate, expensive membership at each studio. The money is spent before they know whether they will keep going, and many people train irregularly or stop after a few weeks.

**Independent fitness studios.** Small studios often track attendance by hand, cannot see in real time how full a class is, risk overbooking the last spot, and have no simple tool that motivates clients to come back every week.

## 2. Project aim

To build **Qadam**, a web platform where one subscription gives access to many studios, classes are booked safely (the last spot can never be sold twice), entry is confirmed with a single-use QR code, and a visit-streak system (**Qadam Streak — "1 qadam алға"**) rewards regular training.

## 3. Objectives

| # | Objective | How we measure it |
|---|-----------|-------------------|
| 1 | Design a relational PostgreSQL database for `users`, `studios`, `workouts`, `bookings`, `payments` with foreign keys, `CHECK` rules and a partial `UNIQUE` index. | Invalid data (more bookings than `max_spots`, a second active booking of the same workout by one user) is rejected by the database itself. |
| 2 | Prevent double-booking of the last spot with row locking (`SELECT ... FOR UPDATE`). | Two simultaneous `POST /bookings` for a workout with 1 free spot: one returns 200, the other 400; `booked_spots` never exceeds `max_spots`. |
| 3 | Build a FastAPI backend with registration, login, hashed passwords (`pbkdf2_sha256`), two roles (user, admin) and a subscription with freeze. | `password_hash` never appears in any API response; admin-only endpoints reject normal users. |
| 4 | Provide card payment with server-side validation (Luhn, expiry) without storing sensitive card data. | Invalid number or expired date returns 400; only `card_last4` is saved, never the full number or CVV. |
| 5 | Implement single-use QR check-in (`confirmed` → `visited`) for studio admins. | Scanning the same code a second time is rejected with 400; the first scan adds +1 qadam. |
| 6 | Implement **Qadam Streak**: visit counter, weekly streak, levels (Newbie … Legend), badges and a Top-10 leaderboard. | Progress bar, badges and ranking update right after a check-in. |
| 7 | Provide a multi-language UI (English + Russian + Kazakh), search across studios, workouts and bookings, and an admin panel with full CRUD for studios and workouts. | All screens change language together; search is case-insensitive and shows a clear "nothing found" state; admin can create, read, update and delete. |
| 8 | Improve speed and reliability: Redis cache for the schedule (TTL + invalidation on booking changes) with in-memory fallback, and workout reminders. | Second schedule request is served from cache; booking clears the cache; the server still starts when Redis is not running. |

## 4. Target users and roles

| Role | Who | Main things they do |
|------|-----|---------------------|
| **Guest** | Visitor without an account | Browse studios and classes, switch language, register or log in. |
| **Member (User)** | Registered client | Buy or freeze a subscription, search, book or cancel a class, show the booking QR code, follow Qadam Streak and the Top-10. |
| **Studio Admin** | Studio / platform staff | Validate QR check-in, view metrics, create / edit / delete studios and workouts. |

## 5. Scope and known limits (MVP)

- Card payment is **simulated** (no real acquiring such as Kaspi or Stripe).
- Session is stored on the client; there is no short-lived JWT with refresh tokens yet.
- Workout reminders are shown in the app / console; there is no SMS or push gateway.
