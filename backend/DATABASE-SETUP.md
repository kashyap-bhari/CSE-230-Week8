# Database and environment setup

1. Install Node.js 20+ and run `npm install` in this directory.
2. Copy `.env.example` to `.env`. Set `MONGO_URI` to local MongoDB or your Atlas connection string. Set `JWT_SECRET` to a unique, long random value (for example generate one with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`). Never commit `.env` or share the key.
3. For Atlas, create a database user and allow the development machine IP in Network Access. The application creates collections and indexes on first use; no manual schema initialization is required.
4. Start backend using `npm start`; it connects before listening. `/health` reports API availability.
5. In the React app, create `.env` with `VITE_API_URL=http://localhost:5000/api`, then run `npm run dev`. Configure `CLIENT_ORIGIN` to match the frontend origin.
6. Register a user, sign in, and create a task. The user's task records persist in MongoDB and are scoped to that authenticated account.

JWTs are held in browser session storage for this assignment and sent using `Authorization: Bearer <token>`. Use HTTPS in deployment and configure production secrets/origins before publishing.
