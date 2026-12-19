# CSE 230 Week 8 — Taskflow

Full-stack authenticated task manager, organized as `frontend/` (React/Vite) and `backend/` (Express/MongoDB/JWT). Week 7 REST API request examples are included under `backend/docs/`. The Week 8 backend extends the task resource with account authentication and per-user task ownership.

## Start the application

1. Configure `backend/.env` from `backend/.env.example` (MongoDB URI and a long random JWT secret). Never commit `.env`.
2. In `backend/`, run `npm install` and `npm start`. The API listens on port 5000 by default.
3. In `frontend/`, run `npm install` and `npm run dev`.
4. Register an account, then create tasks from the protected dashboard.

See [backend/DATABASE-SETUP.md](backend/DATABASE-SETUP.md) for database and environment setup. `GET /health` checks API availability.

## Security and repository hygiene

Environment files, dependencies, build output, and Git history are excluded from this package. Supply a private local `.env` from the example template. Set `CLIENT_ORIGIN` and `VITE_API_URL` to the deployed origins for deployment and use HTTPS.
