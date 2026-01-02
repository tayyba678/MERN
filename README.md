# Local Service Marketplace

A simple MERN application where customers can find local service providers (plumbers, electricians, tutors, cleaners) and book them.

## Tech Stack
- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt
- Frontend: React.js, Vite, Axios, React Router DOM
- Database: MongoDB Atlas
- Deployment: Render (backend) and Vercel/Netlify (frontend)

## Monorepo Structure
```
local-service-marketplace/
 ├── backend/
 │   ├── server.js
 │   ├── config/db.js
 │   ├── models/
 │   │   ├── User.js
 │   │   ├── Provider.js
 │   │   ├── Booking.js
 │   ├── routes/
 │   │   ├── auth.js
 │   │   ├── provider.js
 │   │   ├── booking.js
 │   └── middleware/auth.js
 │   └── .env.example
 │
 ├── frontend/
 │   ├── index.html
 │   ├── vite.config.js
 │   ├── src/
 │   │   ├── pages/
 │   │   │   ├── Login.jsx
 │   │   │   ├── Register.jsx
 │   │   │   ├── Home.jsx
 │   │   │   ├── Providers.jsx
 │   │   │   ├── ProviderDetails.jsx
 │   │   │   ├── DashboardUser.jsx
 │   │   │   ├── DashboardProvider.jsx
 │   │   ├── components/
 │   │   │   ├── Navbar.jsx
 │   │   ├── App.jsx
 │   │   ├── main.jsx
 │   │   ├── api.js
 │   └── package.json
```

## Prerequisites
- Node.js 18+
- A MongoDB Atlas connection string

## Backend Setup
1. Copy env vars and fill in values:
   ```bash
   cp backend/.env.example backend/.env
   # On Windows PowerShell:
   # Copy-Item backend/.env.example backend/.env
   ```
2. Install dependencies and run:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   The API will start on http://localhost:5000

### API Overview
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/providers?category=Plumber
- GET /api/providers/:id
- POST /api/providers (provider only)
- PUT /api/providers/:id (provider only)
- POST /api/bookings (customer only)
- GET /api/bookings/customer (customer only)
- GET /api/bookings/provider (provider only)
- PATCH /api/bookings/:id/status (provider only)

## Frontend Setup (Vite + React)
1. Install and run the dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. By default, the frontend points to `http://localhost:5000`. You can override with an env var:
   - Create `frontend/.env` and set:
     ```
     VITE_API_BASE=http://localhost:5000
     ```

## Auth Notes
- JWT is stored in `localStorage`.
- `ProtectedRoute` guards routes by role: `customer` or `provider`.

## Deployment
- Backend (Render):
  - Create a Web Service from the `backend` folder
  - Build command: `npm install`
  - Start command: `npm start`
  - Add env vars: `MONGO_URI`, `JWT_SECRET`, `CORS_ORIGIN` (e.g., your frontend domain)
- Frontend (Vercel/Netlify):
  - Build command: `npm run build`
  - Publish directory: `dist`
  - Env var: `VITE_API_BASE` pointing to your Render backend URL

## Scripts
- Backend: `npm run dev` (nodemon), `npm start`
- Frontend: `npm run dev` (Vite), `npm run build`, `npm run preview`

## Learning Notes
- Clean code with Express Router and async/await
- Role-based authorization middleware
- Simple status state machine for bookings
