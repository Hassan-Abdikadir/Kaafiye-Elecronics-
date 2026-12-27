# Kaafiye Electronics — Full-Stack Web Application

Rebuilt from `kaafiye-website-demo.html` into a modular full-stack architecture using **React.js (JavaScript + Vite)**, **Node.js + Express (JavaScript)**, **Supabase PostgreSQL**, **Docker**, **GitHub Actions**, and **Vercel**.

## Project Structure

```
Kaafiye Electronics/
├── frontend/               # React.js + Vite (JavaScript)
├── backend/                # Node.js + Express REST API (JavaScript)
├── database/               # Supabase PostgreSQL schema.sql & seed.sql
├── .github/workflows/      # GitHub Actions CI/CD
├── docker-compose.yml      # Multi-container Docker setup
├── vercel.json             # Vercel deployment configuration
└── kaafiye-website-demo.html
```

## 1. Database Setup (Supabase PostgreSQL)

1. Create a project in [Supabase](https://supabase.com).
2. Open **SQL Editor** and run `database/schema.sql`.
3. Run `database/seed.sql` to insert the initial categories and 13 sample products.
4. Copy your `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` into `backend/.env` and `frontend/.env`.

## 2. Local Development

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs on `http://localhost:5000`.

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Runs on `http://localhost:5173`.

## 3. Docker

```bash
docker-compose up --build
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## 4. Deployment (GitHub + Vercel)

1. Push this repository to GitHub.
2. Import the repository in **Vercel**.
3. Set environment variables in Vercel (`VITE_API_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`).
4. Vercel uses `vercel.json` to build `frontend/dist` and route `/api/*` to the backend.
