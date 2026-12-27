# Short URL - Full-Stack URL Shortener

A full-stack URL shortener with user authentication, role-based access (NORMAL / ADMIN), click analytics and an admin dashboard.

**Live Demo:** https://url-shortner-bhcs.onrender.com

> Hosted on Render's free plan, so the first load after some idle time can take 30-50 seconds.

## Features

- Sign up / log in with JWT stored in an httpOnly cookie
- Passwords hashed with bcrypt
- Generate short links for any URL (https:// is added automatically if missing)
- Short links redirect to the original URL and count every click
- "Your URLs" table with click counts for each user
- Role-based access: NORMAL and ADMIN
- Admin page to view all URLs from all users
- Protected routes on the React frontend

## Tech Stack

**Frontend:** React (Vite), Tailwind CSS, React Router

**Backend:** Node.js, Express, Mongoose, JWT, bcryptjs, cookie-parser, shortid

**Database:** MongoDB (local for development, MongoDB Atlas in production)

**Deployment:** Render (single web service: Express serves the React build)

## Project Structure

```
URL-SHORTNER/
├── backend/
│   ├── constrollers/     # user and url controllers
│   ├── middlewares/      # auth (checkForAuthentication, restrictTo)
│   ├── models/           # user and url schemas
│   ├── routes/           # user, url and api routes
│   ├── service/          # JWT helpers
│   ├── connect.js        # MongoDB connection
│   ├── index.js          # entry point
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/   # Navbar, ProtectedRoute
│   │   ├── context/      # AuthContext
│   │   ├── pages/        # Home, Login, Signup, Admin
│   │   ├── api.js
│   │   └── App.jsx
│   └── .env.production
└── README.md
```

## API Overview

| Method | Route | Access | Description |
| ------ | ----- | ------ | ----------- |
| POST | `/user` | Public | Sign up |
| POST | `/user/login` | Public | Log in |
| POST | `/user/logout` | Logged in | Log out |
| GET | `/api/me` | Logged in | Current user |
| GET | `/api/urls` | Logged in | Current user's URLs |
| GET | `/api/admin/urls` | ADMIN | All URLs with owner details |
| POST | `/url` | Logged in | Create a short URL |
| GET | `/url/analytics/:shortId` | Logged in | Click analytics for a short URL |
| GET | `/:shortId` | Public | Redirect to the original URL |

## Run Locally

**Prerequisites:** Node.js and MongoDB (local or Atlas).

```bash
git clone https://github.com/webdev-anup/URL-SHORTNER.git
cd URL-SHORTNER
```

**Backend**

```bash
cd backend
npm install
```

Create `backend/.env` (see `.env.example`):

```
PORT=8001
MONGO_URL=mongodb://localhost:27017/short-url
JWT_SECRET=your_long_random_secret
```

```bash
npm run dev
```

**Frontend** (in a new terminal)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Make a User ADMIN

Sign up normally, then update the role in MongoDB (mongosh, Compass or Atlas Data Explorer):

```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "ADMIN" } })
```

Log out and log in again so the new role is picked up.

## Deployment (Render + MongoDB Atlas)

1. Create a free MongoDB Atlas cluster and a database user. In Network Access, allow `0.0.0.0/0`.
2. Create a Render Web Service from this repo.
   - Build Command: `npm install --prefix backend && npm install --prefix frontend && npm run build --prefix frontend`
   - Start Command: `npm start --prefix backend`
3. Add environment variables: `MONGO_URL`, `JWT_SECRET`, `NODE_ENV=production`.

In production, Express serves `frontend/dist`, so the frontend and API share one origin and cookies work without extra CORS setup.

## Screenshots
![Uploading Screenshot 2026-12-27 015556.png…]()
<img width="1917" height="1027" alt="Screenshot 2026-12-27 015556" src="https://github.com/user-attachments/assets/c86c9ae0-f63a-4171-8e12-cc9c6bcd9423" />



## Author

**Anup Patwa** - [GitHub](https://github.com/webdev-anup)
