# Database Schema

MongoDB via Mongoose. 8 collections, designed together up front so every
module (1–10) builds on relationships that already make sense, rather than
each module bolting on its own disconnected schema.

## Entity relationship overview

```
User ──┬── favouriteGyms[] ──> Gym
       ├── (1:1) ──> Membership ──> Plan
       ├── (1:N) ──> CheckIn ──> Gym
       ├── (1:N) ──> Booking ──> Class ──> Gym
       └── (1:N) ──> Payment ──> Membership, Gym

Gym ──┬── owner ──> User (role: gym_owner)
      ├── timetable[] (embedded - recurring weekly schedule)
      └── (1:N) ──> Class (concrete bookable sessions)
```

## Collections

### `User`
| Field | Type | Notes |
|---|---|---|
| name, email, password | String | password is bcrypt-hashed, `select: false` by default |
| phone, avatar | String | optional profile fields |
| role | enum | `user` \| `gym_owner` \| `admin` |
| favouriteGyms | [ObjectId → Gym] | Module 7 dashboard |
| resetPasswordToken, resetPasswordExpire | String, Date | SHA-256 hash of the token, not the raw token (Module 1) |
| refreshTokenHash | String | hash of current valid refresh token, enables logout/rotation |

### `Gym`
| Field | Type | Notes |
|---|---|---|
| name, description | String | |
| owner | ObjectId → User | must have role `gym_owner` |
| address | { street, suburb, state, postcode } | `state` restricted to AU state enum |
| location | GeoJSON Point | `2dsphere` index — powers "near me" search + map (Module 2, 3) |
| facilities | [String enum] | filter chips in search UI |
| images | [String] | gallery (Module 3) |
| timetable | [embedded subdocument] | recurring weekly classes shown on gym detail page |
| capacity, priceFrom, rating | Number | search/sort/filter fields |

Indexes: `2dsphere` on `location`, text index on `name` + `address.suburb`
for keyword search (Module 2).

### `Class`
Concrete, dated bookable sessions — separate from `Gym.timetable` (which is
just the recurring weekly pattern shown on the gym page). `bookedCount` is
only ever changed with atomic `$inc`, never trusted from the client, so two
simultaneous bookings can't both slip through and overbook (Module 8).

### `Plan`
Admin-managed pricing catalogue (Module 10 edits these; Module 6 users
subscribe against them). Kept as a real collection instead of a hardcoded
enum so pricing changes don't need a code deploy. `tier` (1/2/3) is what
lets the backend detect upgrade vs. downgrade automatically when a user
switches plans.

### `Membership`
One document per user (`unique: true` on `user`). `history[]` is an
append-only audit log of every subscribe/upgrade/downgrade/cancel/renew
action — this is what powers the "membership history" view and gives
Module 9/10 dashboards real data to report on.

### `CheckIn`
The most carefully designed collection, because it backs two rules at once:

- **Module 4 (QR Pass):** a document is created the instant a QR is
  generated, `status: "pending"`, `qrExpiresAt = now + 60s`. The gym's
  scanner hits validate; it only succeeds if the current time is still
  before `qrExpiresAt`.
- **Module 5 (One gym per day):** `dateKey` stores the calendar day as
  `"YYYY-MM-DD"`. Before creating a new check-in, the backend looks up any
  validated check-in for that user on that `dateKey`. Same gym → allowed
  (re-entry). Different gym → `409 Conflict`.

This is deliberately **not** a unique index on `(user, dateKey)` — a unique
index would block same-gym re-entry, which the brief explicitly requires to
still work. The rule is enforced in the controller, where it can tell same
gym from different gym; the schema just supports the query with a compound
index on `(user, dateKey)`.

### `Booking`
Compound **partial unique index** on `(user, class)` where `status: "booked"`
— guarantees a user can't hold two active bookings for the same class even
under concurrent requests, without blocking them from re-booking after a
cancellation (Module 8's overbooking prevention).

### `Payment`
Revenue ledger. Every payment links to the `user`, the `membership` it paid
for, and the `gym` it should be attributed to — that last link is what lets
Module 9 (gym owner revenue) and Module 10 (admin financial reports) query
by gym without joining through Membership → Plan every time.
