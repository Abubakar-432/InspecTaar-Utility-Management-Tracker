# Inspec-Taar

**Household Utility Budget & Wallet System**

A MERN-stack fintech web application designed for Pakistani households to manage utility-bill budgets, track expenses by utility category (electricity, water, gas, internet), maintain a demo wallet for bill payments and inter-user transfers, and avoid bill shock through proactive budget warnings.

Built as the FinTech Semester 6 final project at FAST University Islamabad (Spring 2026).

---

## Tech Stack

- **Frontend**: React (Vite) + Tailwind CSS + React Router + Recharts + Framer Motion + Axios
- **Backend**: Node.js + Express + Mongoose
- **Database**: MongoDB Atlas
- **Auth**: JWT + bcrypt
- **Security**: Helmet + CORS + express-rate-limit + express-validator

## Project Structure

\`\`\`
inspectaar/
├── backend/              Express API server
│   └── src/
│       ├── config/       DB connection + env validation
│       ├── controllers/  Route logic
│       ├── models/       Mongoose schemas
│       ├── routes/       Endpoint definitions
│       ├── middlewares/  Auth, role, validation, error, rate limit
│       ├── validations/  Request validation schemas
│       ├── utils/        Helpers (response, errors, transaction IDs, suspicious rules)
│       ├── app.js        Express app + middleware chain
│       └── server.js     Server bootstrap + DB connection
└── frontend/             React (Vite) SPA — coming in Step 1.5
\`\`\`

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB Atlas account (free tier works)
- npm

### Backend Setup
\`\`\`bash
cd backend
cp .env.example .env       # Fill in MongoDB URI and JWT secret
npm install
npm run dev                # Starts on http://localhost:5000
\`\`\`

Health check: `http://localhost:5000/api/health`

## Deployment Links

- **Frontend (deployed)**: _to be added in Phase 3_
- **Backend (deployed)**: _to be added in Phase 3_

## Suspicious Transaction Rules (Implemented in Backend)

1. **High-value transfer** — any transfer above PKR 100,000
2. **Burst transfers** — more than 5 transfers within 10 minutes
3. **Repeated failed withdrawals** — 3+ failed attempts in 24 hours
4. **Newbie large transaction** — account < 24h old attempting > PKR 25,000
5. **Same-amount repetition** — same exact amount to same receiver 3+ times in 1 hour
6. **Blocked-user attempt** — any wallet action by a blocked user (logged + flagged)

---

_Educational project — FAST University Islamabad — FinTech Program_