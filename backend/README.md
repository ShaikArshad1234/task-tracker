# Task Tracker — Backend

REST API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** for the Task Tracker application.

## Tech Stack
- Node.js + Express.js
- MongoDB + Mongoose
- CORS, dotenv

## Folder Structure
```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   └── taskController.js  # CRUD logic
├── models/
│   └── Task.js             # Mongoose schema
├── routes/
│   └── taskRoutes.js       # API routes
├── middleware/
│   └── errorMiddleware.js  # 404 + centralized error handler
├── server.js                # App entry point
├── package.json
└── .env.example
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Then fill in your `MONGO_URI` (local MongoDB or MongoDB Atlas).

3. Run in development (auto-restart with nodemon):
   ```bash
   npm run dev
   ```

4. Run in production:
   ```bash
   npm start
   ```

Server starts at `http://localhost:5000` by default.

## API Endpoints

| Method | Endpoint          | Description           |
|--------|-------------------|------------------------|
| GET    | `/api/tasks`        | Get all tasks (optional `?status=pending`) |
| GET    | `/api/tasks/:id`    | Get a single task     |
| POST   | `/api/tasks`        | Create a new task     |
| PUT    | `/api/tasks/:id`    | Update a task          |
| DELETE | `/api/tasks/:id`    | Delete a task          |

### Task Schema
```json
{
  "title": "string (required, 3-100 chars)",
  "description": "string (optional, max 500 chars)",
  "status": "pending | in-progress | completed",
  "priority": "low | medium | high",
  "dueDate": "date (optional)"
}
```

### Example: Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Finish report","description":"Q2 summary","priority":"high"}'
```

## Deployment (Render example)
1. Push the `backend/` folder to GitHub.
2. On [Render](https://render.com), create a new **Web Service** pointing to the repo/`backend` directory.
3. Build command: `npm install`. Start command: `npm start`.
4. Add environment variables (`MONGO_URI`, `CLIENT_URL`, `NODE_ENV=production`) in the Render dashboard.
5. Use a MongoDB Atlas connection string for `MONGO_URI` (whitelist `0.0.0.0/0` or Render's IPs in Atlas Network Access).
