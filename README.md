# Full-Stack Library System

A production-ready, end-to-end Library Management System built with **NestJS** (Backend) and **React** (Frontend). This project demonstrates a full-stack workflow including authentication, database management, and containerization.

## 📚 Project Overview

The system allows users to browse books, view authors, and borrow/return books. It features role-based access control (RBAC) where Admins can manage inventory (Books/Authors) and Users can borrow items.

### Key Features
- **Authentication**: JWT-based auth with secure password hashing (bcrypt).
- **Books Management**: CRUD operations, search, filtering, and availability tracking.
- **Borrowing System**: Transactional borrow/return flow ensuring data consistency.
- **Documentation**: Auto-generated Swagger/OpenAPI docs.
- **Deployment**: Dockerized backend and database.

## 🛠 Tech Stack

- **Backend**: NestJS (TypeScript), Prisma ORM
- **Database**: PostgreSQL
- **Frontend**: React (TypeScript), Vite, Axios, React Router
- **DevOps**: Docker, Docker Compose

## 📂 Project Structure

```
/library-system
├── backend/                # NestJS Application
│   ├── src/
│   │   ├── auth/           # Authentication Module
│   │   ├── books/          # Books CRUD & Logic
│   │   ├── borrow/         # Borrowing Logic
│   │   └── ...
│   ├── prisma/             # Database Schema & Seeds
│   ├── Dockerfile
│   └── test/               # E2E Tests
├── frontend/               # React Application
│   ├── src/
│   │   ├── components/     # Reusable Components
│   │   ├── context/        # Auth Context
│   │   ├── pages/          # Application Pages
│   │   └── api/            # Axios Setup
│   └── ...
├── docker-compose.yml      # Container Orchestration
└── README.md
```

## 🚀 Getting Started

### Option 1: Docker (Recommended)

Run the entire backend stack (Postgres + NestJS + Adminer) with one command.

1.  **Configure Environment**:
    Ensure `backend/.env` exists or `docker-compose.yml` environment variables are sufficient (default provided).

2.  **Run with Docker Compose**:
    ```bash
    docker-compose up --build
    ```
    - **Backend API**: `http://localhost:3000`
    - **Adminer (DB GUI)**: `http://localhost:8080` (System: PostgreSQL, Server: postgres, User: postgres, Pass: postgrespassword, DB: library_db)

    *Note: The Docker setup automatically runs migrations and seeds the database.*

### Option 2: Local Development

#### Prerequisites
- Node.js (v18+)
- PostgreSQL (running locally or via Docker)

#### 1. Database Setup
Start a Postgres instance. If you have Docker but want to run the app locally:
```bash
docker run --name library-postgres -e POSTGRES_PASSWORD=postgrespassword -e POSTGRES_DB=library_db -p 5432:5432 -d postgres:15
```

#### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Configure Environment
cp .env.example .env
# Edit .env if your DB credentials differ from the example

# Run Migrations & Seed Data
npx prisma migrate dev --name init
npx prisma db seed

# Start Server
npm run start:dev
```
The API will be available at `http://localhost:3000`.

#### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start Development Server
npm run dev
```
The Frontend will be available at `http://localhost:5173` (usually).

## 🔐 Authentication

The database is seeded with the following credentials:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin1@example.com` | `adminpassword123` |
| **User** | `user1@example.com` | `userpassword123` |

## 📡 API Documentation

Full Swagger/OpenAPI documentation is available at:
**[http://localhost:3000/api/docs](http://localhost:3000/api/docs)**

### Key Endpoints (cURL Examples)

| Action | Method | Endpoint | Example cURL |
|--------|--------|----------|--------------|
| **Login** | POST | `/auth/login` | `curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"email":"admin1@example.com", "password":"adminpassword123"}'` |
| **List Books** | GET | `/books` | `curl http://localhost:3000/books` |
| **Create Book** | POST | `/books` | `curl -X POST http://localhost:3000/books -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" -d '{"title":"New Book", "authorId":"<UUID>", "totalCopies":5}'` |
| **Borrow Book** | POST | `/borrow` | `curl -X POST http://localhost:3000/borrow -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" -d '{"userId":"<UUID>", "bookId":"<UUID>"}'` |
| **Return Book** | POST | `/return` | `curl -X POST http://localhost:3000/return -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" -d '{"userId":"<UUID>", "bookId":"<UUID>"}'` |

## 🎥 Demo Video Guide

**Resolution**: 1920x1080 (1080p)
**Length**: 3–5 minutes
**Hosting**: YouTube (Unlisted)

### Recommended Script

1.  **Intro (0:00-0:30)**: Briefly introduce the project, tech stack, and the goal (Library System). Show the empty/initial state or the code structure in VS Code.
2.  **Setup & Run (0:30-1:00)**: Show running `docker-compose up` or `npm run start:dev`. Show the Swagger docs loading to prove the backend is up.
3.  **Authentication (1:00-1:30)**: Open the Frontend. Log in as an Admin (`admin1@example.com`). Show the JWT token in LocalStorage (DevTools).
4.  **Core Flow - Books (1:30-2:30)**:
    - Navigate to "Books".
    - Create a new Author (if needed) and a new Book.
    - Show the book appearing in the list.
    - Filter by "Available Only".
5.  **Core Flow - Borrowing (2:30-3:30)**:
    - Click "Borrow" on a book. Select a User. Confirm.
    - Show the "Available Copies" count decrease.
    - (Optional) Log in as that User to see it in their profile (if implemented) or just stay as Admin.
    - Click "Return". Show the count increase.
6.  **Code Walkthrough (3:30-4:30)**: Briefly show the `BorrowService` transaction logic (backend) and the `AuthContext` (frontend) to demonstrate code quality.
7.  **Outro**: Wrap up.

## ✅ GitHub Submission Checklist

- [ ] Remove `node_modules` and `dist` folders (if not using .gitignore).
- [ ] Ensure `.env` files are NOT committed (use `.env.example`).
- [ ] Include this `README.md`.
- [ ] Commit Message Example: `feat: implement borrow transaction logic` or `chore: initial project setup`.

## 🤖 AI Assistance & Originality

This project utilizes AI tools for initial scaffolding (boilerplate generation) and repetitive tasks. However, the core business logic, architectural decisions (NestJS modules, Prisma schema design), and frontend state management were implemented and reviewed by the developer. This approach aligns with modern "AI-assisted" development practices while ensuring code ownership and understanding.
