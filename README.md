# Ajaia Docs Backend

## Setup

1. Install Node.js and dependencies with `npm install`.
2. Copy `.env.example` to `.env` and add your MongoDB URI and a JWT secret with at least 32 characters.
3. Start the development server with `npm run dev`.

The `.env` file contains private credentials. Do not commit it.

## Folder guide

- `config/`: database connection
- `controllers/`: request handling and application logic
- `middleware/`: authentication and error handling
- `models/`: MongoDB data models
- `routes/`: API paths connected to controllers
- `utils/`: small shared helper functions
- `server.js`: configures Express and starts the backend

## API paths

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `/api/documents`
