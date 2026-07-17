# API Documentation

Base URL (dev): `http://localhost:5000/api`

All request/response bodies are JSON. Protected routes require an
`Authorization: Bearer <accessToken>` header. The refresh token is sent
automatically as an httpOnly cookie — the frontend never touches it directly.

---

## Module 1 — Authentication (`/api/auth`)

### `POST /auth/register`
Create a new account.

**Body:**
```json
{ "name": "Jordan Smith", "email": "jordan@example.com", "password": "password123", "role": "user" }
```
`role` is optional — `"user"` (default) or `"gym_owner"`. `"admin"` cannot be
self-registered.

**201 Response:**
```json
{
  "success": true,
  "accessToken": "eyJhbGciOi...",
  "user": { "id": "...", "name": "Jordan Smith", "email": "jordan@example.com", "role": "user" }
}
```
Also sets an httpOnly `refreshToken` cookie (7-day expiry).

**Errors:** `409` email already registered · `400` validation failed (see `errors[]`)

---

### `POST /auth/login`
**Body:** `{ "email": "...", "password": "..." }`
**200 Response:** same shape as register.
**Errors:** `401` invalid email or password

---

### `POST /auth/refresh`
Issues a new access token using the httpOnly refresh cookie. Called
automatically by the frontend's Axios interceptor whenever a request gets a
`401` — you generally don't need to call this manually.

**200 Response:** `{ "success": true, "accessToken": "..." }`
**Errors:** `401` refresh token missing, invalid, or expired

---

### `POST /auth/logout` 🔒
Invalidates the refresh token and clears the cookie.
**200 Response:** `{ "success": true, "message": "Logged out" }`

---

### `GET /auth/me` 🔒
Returns the current logged-in user's profile.
**200 Response:** `{ "success": true, "user": { ... } }`

---

### `POST /auth/forgot-password`
**Body:** `{ "email": "..." }`
Always returns the same generic message whether or not the email is
registered (prevents account enumeration). Sends a reset link to
`{CLIENT_URL}/reset-password/{token}` if the account exists.

**200 Response:**
```json
{ "success": true, "message": "If an account exists for that email, a reset link has been sent." }
```

---

### `POST /auth/reset-password/:token`
**Body:** `{ "password": "newPassword123" }`
**200 Response:** `{ "success": true, "message": "Password reset - please log in" }`
**Errors:** `400` link invalid or expired (tokens expire after 15 minutes)

---

## Planned endpoints (Modules 2–10)

These aren't built yet — listed here so the API surface is planned
end-to-end before implementation, and so the frontend/backend contract is
agreed up front.

| Module | Method & Route | Purpose |
|---|---|---|
| 2 | `GET /gyms?search=&suburb=&facility=&page=` | Search + filter gym listings |
| 2 | `GET /gyms/:id` | Gym detail (also used by Module 3) |
| 4 | `POST /checkin` | Generate a 60s-expiry QR pass |
| 4/5 | `POST /checkin/validate` | Gym scans QR → validates + enforces one-gym-per-day |
| 6 | `GET /memberships/plans` | List available plans |
| 6 | `POST /memberships/subscribe` | Subscribe to a plan |
| 6 | `PATCH /memberships/change-plan` | Upgrade/downgrade |
| 6 | `POST /memberships/cancel` | Cancel membership |
| 7 | `GET /dashboard` | Aggregated user dashboard data |
| 8 | `POST /bookings` | Book a class (atomic capacity check) |
| 8 | `DELETE /bookings/:id` | Cancel a booking |
| 9 | `GET /owner/analytics` | Gym owner revenue/check-in/booking analytics |
| 10 | `GET /admin/users`, `/admin/gyms`, `/admin/reports` | Admin management + reporting |

Each will get full request/response documentation here as it's built.
