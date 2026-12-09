# Diagrams — Qadam

## 1. Use-case diagram

```mermaid
flowchart LR
    Guest([Guest])
    Member([Member / User])
    Admin([Studio Admin])

    subgraph Qadam["Qadam — Gym Booking System"]
        UC1(Register / Log in)
        UC2(Browse studios and workouts)
        UC3(Search studios, workouts, bookings)
        UC4(Switch language EN / RU / KZ)
        UC5(Buy or freeze subscription)
        UC6(Book or cancel a workout)
        UC7(Show booking QR code)
        UC8(View Qadam Streak, badges, Top-10)
        UC9(Validate QR check-in)
        UC10(Manage studios and workouts - CRUD)
        UC11(View admin metrics)
    end

    Guest --- UC1
    Guest --- UC2
    Guest --- UC4
    Member --- UC1
    Member --- UC2
    Member --- UC3
    Member --- UC4
    Member --- UC5
    Member --- UC6
    Member --- UC7
    Member --- UC8
    Admin --- UC1
    Admin --- UC3
    Admin --- UC9
    Admin --- UC10
    Admin --- UC11
```

### Actors and use cases

| Actor | Use cases |
|-------|-----------|
| **Guest** | Register / log in; browse studios and workouts; switch language. |
| **Member (User)** | Log in; browse; search studios, workouts and own bookings; switch language; buy or freeze a subscription (card validated by Luhn and expiry); book or cancel a workout; show booking QR code; view Qadam Streak, badges and Top-10. |
| **Studio Admin** | Log in; search; validate QR check-in (single use, `confirmed` → `visited`); create, read, update and delete studios and workouts; view admin metrics. |

Text fallback (if Mermaid is not rendered):

```
Guest   -> Register/Login, Browse, Switch language
Member  -> Login, Browse, Search, Switch language, Buy/Freeze subscription,
           Book/Cancel workout, Show QR, View Streak & Top-10
Admin   -> Login, Search, Validate QR check-in, CRUD studios/workouts, View metrics
```

## 2. ER diagram

> Column names are kept simple for readability. Compare with `backend/models.py` and rename columns in this file if they differ.

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : makes
    USERS ||--o{ PAYMENTS : pays
    STUDIOS ||--o{ WORKOUTS : offers
    WORKOUTS ||--o{ BOOKINGS : has

    USERS {
        int id PK
        string phone UK
        string password_hash
        string role "user or admin"
        bool is_frozen
        date subscription_end
    }
    STUDIOS {
        int id PK
        string name
        string category "Gym, Yoga, CrossFit, Swimming"
    }
    WORKOUTS {
        int id PK
        int studio_id FK
        string title
        datetime start_time
        int max_spots
        int booked_spots "CHECK 0 <= booked_spots <= max_spots"
    }
    BOOKINGS {
        int id PK
        int user_id FK
        int workout_id FK
        string qr_code UK
        string status "confirmed, visited, cancelled"
    }
    PAYMENTS {
        int id PK
        int user_id FK
        string card_last4 "last 4 digits only"
        int plan_months
        int amount
        datetime created_at
    }
```

### Tables and relationships

| Table | Primary key | Foreign keys | Rules |
|-------|-------------|--------------|-------|
| `users` | `id` | — | `phone` unique; `password_hash` (pbkdf2_sha256), never returned by the API; `role` = user / admin. |
| `studios` | `id` | — | Has a category used by the filter. |
| `workouts` | `id` | `studio_id → studios.id` | `CHECK (booked_spots >= 0 AND booked_spots <= max_spots)`; row is locked with `SELECT ... FOR UPDATE` while booking. |
| `bookings` | `id` | `user_id → users.id`, `workout_id → workouts.id` | `qr_code` unique; **partial UNIQUE index** (`uq_active_booking`): one user cannot have two active bookings of the same workout; `status` moves `confirmed → visited` once. |
| `payments` | `id` | `user_id → users.id` | Stores only `card_last4`, plan length, amount and time. |

**Relationships:** one studio has many workouts; one user has many bookings and payments; one workout has many bookings.

**Security note:** the full card number and CVV are validated on the server (Luhn, expiry) and **never stored or logged**. Only `card_last4` is saved. Card payment is simulated; there is no real acquiring.
