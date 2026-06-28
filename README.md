# Task Tracker — MERN Stack

A full-stack task management web app built with **MongoDB**, **Express.js**, **React.js**, and **Node.js**.

Create, view, update, and delete tasks with status (`pending` / `in-progress` / `completed`), priority (`low` / `medium` / `high`), and due dates — all backed by a REST API and a responsive React UI that updates without page refreshes.

## Folder Structure

```
task-tracker/
├── backend/          Express + MongoDB REST API
│   ├── config/        db.js              MongoDB connection
│   ├── controllers/    taskController.js  CRUD logic
│   ├── models/         Task.js            Mongoose schema
│   ├── routes/         taskRoutes.js      API routes
│   ├── middleware/     errorMiddleware.js 404 + error handler
│   ├── server.js       App entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/         React (Vite) client
│   ├── public/
│   ├── src/
│   │   ├── components/  TaskForm.jsx, TaskList.jsx, TaskItem.jsx
│   │   ├── services/    api.js  (axios client)
│   │   ├── App.jsx, main.jsx, App.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md (this file)
```

## Features

- ✅ Full CRUD on tasks (create, read, update, delete)
- ✅ Client-side **and** server-side form validation (title length, description length, enum checks)
- ✅ REST API with proper status codes (200/201/400/404/500) and consistent JSON response shape
- ✅ MongoDB persistence via Mongoose, with schema-level validation
- ✅ Status filter chips (All / Pending / In progress / Completed) and a one-click complete toggle
- ✅ Fully responsive layout, accessible focus states, reduced-motion support
- ✅ Optimistic, dynamic UI updates — no full page reloads after any action
- ✅ Centralized error handling on both client and server

## Quick Start (Local Development)

You'll need [Node.js](https://nodejs.org/) (v18+) and either a local MongoDB instance or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster.

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set MONGO_URI to your local or Atlas connection string
npm run dev
```

The API runs at `http://localhost:5000`.

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
cp .env.example .env
# .env already defaults to http://localhost:5000/api — adjust if needed
npm run dev
```

The app runs at `http://localhost:5173` and talks to the backend automatically.

## API Reference

Base URL: `/api/tasks`

| Method | Endpoint    | Body                                                              | Description       |
|--------|-------------|--------------------------------------------------------------------|--------------------|
| GET    | `/`           | —                                                                    | List all tasks (optional `?status=` filter) |
| GET    | `/:id`        | —                                                                    | Get one task        |
| POST   | `/`           | `{ title, description?, status?, priority?, dueDate? }`             | Create a task       |
| PUT    | `/:id`        | any subset of the fields above                                      | Update a task       |
| DELETE | `/:id`        | —                                                                    | Delete a task        |

All responses follow the shape `{ success, data, message?, errors? }`.

## Deployment

This app deploys as two independent services — a static frontend and a Node API.

### Backend → Render / Railway

1. Push this repo to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) (or Railway), pointing at the `backend` folder.
   - Build command: `npm install`
   - Start command: `npm start`
3. Add environment variables: `MONGO_URI` (from MongoDB Atlas), `CLIENT_URL` (your deployed frontend URL), `NODE_ENV=production`.
4. Deploy — you'll get a public API URL like `https://task-tracker-api.onrender.com`.

### Database → MongoDB Atlas

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Under **Network Access**, allow access from anywhere (`0.0.0.0/0`) or your host's IPs.
3. Under **Database Access**, create a user and copy the connection string into `MONGO_URI`.

### Frontend → Vercel / Netlify

1. Import the repo, set the **root directory** to `frontend`.
2. Build command: `npm run build`. Output directory: `dist`.
3. Add environment variable `VITE_API_URL` = your deployed backend URL + `/api` (e.g. `https://task-tracker-api.onrender.com/api`).
4. Deploy — you'll get a public URL like `https://task-tracker.vercel.app`.

Once both are live, update the backend's `CLIENT_URL` env var to the deployed frontend URL so CORS allows requests from production.

## Tech Stack Summary

| Layer    | Technology |
|----------|------------|
| Frontend | React 18, Vite, Axios |
| Backend  | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Styling  | Plain CSS (custom design system, no framework) |
