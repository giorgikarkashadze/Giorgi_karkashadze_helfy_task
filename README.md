# Task Manager App

A task manager with a React frontend and an Express.js backend using in-memory storage.

## Tech Stack
- Frontend: React (Vite), plain CSS
- Backend: Node.js, Express.js, cors

## Backend Setup
1. cd backend
2. npm install
3. npm run start (runs on http://localhost:4000)

## Frontend Setup
1. cd frontend
2. npm install
3. npm run dev (runs on http://localhost:5173)

Start the backend first, then the frontend. The frontend calls the API at http://localhost:4000/api by default. To change it, set VITE_API_URL in a .env file inside frontend/.

## API Documentation

Base URL: http://localhost:4000/api

Task model:
{ id: number, title: string, description: string, completed: boolean, createdAt: Date, priority: 'low' | 'medium' | 'high' }

Successful responses wrap the result in a data field.

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | /tasks | Get all tasks (returns data and count) | 200 |
| POST | /tasks | Create a task (title required; priority defaults to medium) | 201 |
| PUT | /tasks/:id | Update a task (fields you send are updated) | 200 |
| DELETE | /tasks/:id | Delete a task | 200 |
| PATCH | /tasks/:id/toggle | Toggle completed status | 200 |

Error responses: 400 for validation errors or an invalid id, 404 when a task or route is not found, 500 for unexpected server errors. Body shape: { error: string, details?: string[] }.

## Assumptions and Design Decisions
- [Used Vite instead of Create React App because CRA is deprecated, so source files use .jsx]
- [Task ids come from an incrementing counter so deleted ids are never reused]

## Time Spent
- Backend: 100min
- Frontend core: 90min
- Styling:  30min
- Testing and debugging: 20min