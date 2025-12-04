# Project Deliverables & Verification

## 📦 Deliverables

| Component | Path | Description |
|-----------|------|-------------|
| **Backend** | `/backend` | NestJS API with Prisma & Postgres |
| **Frontend** | `/frontend` | React + TypeScript + Vite UI |
| **Database** | `/backend/prisma` | Schema, Migrations, and Seed Script |
| **Docker** | `Dockerfile`, `docker-compose.yml` | Containerization setup |
| **Tests** | `/backend/test` | E2E Tests for Auth and Borrow flows |
| **Docs** | `README.md` | Setup and Usage Instructions |

## ✅ Verification Checklist

### 1. Automated Verification
Run the end-to-end tests to verify the core logic (Auth, Borrow, Return).
```bash
cd backend
npm run test:e2e
```
**Expected Output:**
- Tests should pass (green).
- Should verify Login, Borrow (decrement copies), and Return (increment copies).

### 2. Manual Verification (API)
Ensure the backend is running (`npm run start:dev` or via Docker).

**Verify Seeded Admin Login:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin1@example.com", "password":"adminpassword123"}'
```
*Should return a JWT `access_token`.*

**Verify Books List:**
```bash
curl http://localhost:3000/books
```
*Should return a list of seeded books (Harry Potter, etc.).*

### 3. Manual Verification (Frontend)
1.  Navigate to `http://localhost:5173`.
2.  Login with `admin1@example.com` / `adminpassword123`.
3.  Go to **Books** page.
4.  Click **Borrow** on a book (e.g., "Harry Potter"). Select a user.
5.  Verify "Available Copies" decreases.
6.  Click **Return**. Verify "Available Copies" increases.

## 🌳 Git Strategy

**Branch Name:** `feature/library-system`

**Commit History Example:**
- `init: project skeleton` (Initial folders and config)
- `feat: prisma schema + migrations + seed` (Database setup)
- `feat: nestjs modules & endpoints` (Backend logic)
- `test: add borrow tests` (E2E testing)
- `feat: react frontend basics` (UI implementation)
- `chore: docker + docs` (Final polish)

## 📝 Final Notes
- The project uses **Postgres** (via Docker) and **JWT** for security.
- **Swagger Docs** are available at `/api/docs` for easy API exploration.
