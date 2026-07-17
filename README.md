# FitFinder AU — Australian Fitness Aggregator Platform

A MERN-stack platform for discovering, comparing, and checking into gyms
across Australia — built for the Developer Trainee Technical Assessment.

## Tech stack

- **Frontend:** React 18 (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT auth
- **Bonus:** Dark mode (done), responsive UI (done), QR codes, Google Maps, Docker

## Project structure

```
fitness-aggregator/
├── backend/
│   ├── server.js              # entrypoint
│   └── src/
│       ├── config/db.js       # MongoDB connection
│       ├── models/            # Mongoose schemas (all 8 collections)
│       ├── controllers/       # route handler logic
│       ├── routes/            # Express routers
│       ├── middleware/        # auth, error handling, validation
│       └── utils/             # token generation, email, helpers
├── frontend/
│   └── src/
│       ├── pages/             # route-level components
│       ├── components/        # shared UI (Navbar, etc.)
│       ├── context/           # AuthContext (global user state)
│       ├── services/api.js    # Axios instance + auth refresh logic
│       ├── routes/            # ProtectedRoute wrapper
│       └── hooks/             # useDarkMode, etc.
└── docs/
    ├── API_DOCUMENTATION.md
    └── DATABASE_SCHEMA.md
```

## Getting started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # then fill in MONGO_URI, JWT_SECRET, etc.
npm run dev                # starts on http://localhost:5000
```

You need a MongoDB instance — either install MongoDB locally, or create a
free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and paste its
connection string into `MONGO_URI`.

Generate strong secrets for `JWT_SECRET` and `JWT_REFRESH_SECRET`, e.g.:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

For the Forgot Password email flow in dev, create a free
[Ethereal](https://ethereal.email/) inbox and put its credentials in the
`SMTP_*` variables — the reset link will show up there instead of a real inbox.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                # starts on http://localhost:5173
```

The dev server proxies `/api/*` to `http://localhost:5000` automatically
(see `vite.config.js`), so no CORS setup is needed locally.

### 3. Try it

Visit `http://localhost:5173`, register an account, and you'll land on a
protected `/dashboard` route — proving the full auth pipeline (register →
JWT issued → protected route → refresh token → logout) works end to end.

