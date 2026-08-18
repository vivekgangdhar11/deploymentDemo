# Note App (MERN Stack)

A simple full-stack note-taking app built with MongoDB, Express, React (Vite), and Node.js. The frontend and backend live in separate folders and run as two independent apps.

```
note-app/
├── backend/     # Express + MongoDB REST API
└── frontend/    # React (Vite) client
```

## Prerequisites

- Node.js 18+
- A MongoDB instance (local install, or a free MongoDB Atlas cluster)

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env   # then edit MONGO_URI if needed
npm run dev             # starts on http://localhost:5000
```

`.env` variables:

| Key         | Description                          |
|-------------|---------------------------------------|
| PORT        | Port for the API (default 5000)       |
| MONGO_URI   | MongoDB connection string             |

### API Endpoints

| Method | Route            | Description        |
|--------|------------------|---------------------|
| GET    | /api/notes       | Get all notes       |
| GET    | /api/notes/:id   | Get a single note   |
| POST   | /api/notes       | Create a note       |
| PUT    | /api/notes/:id   | Update a note       |
| DELETE | /api/notes/:id   | Delete a note       |

## 2. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env   # edit VITE_API_URL if your backend runs elsewhere
npm run dev              # starts on http://localhost:5173
```

## 3. Use the app

With both servers running, open http://localhost:5173 in your browser. You can create, view, edit, and delete notes — changes are saved to MongoDB through the API.

## Tech notes

- Backend: Express, Mongoose, CORS, dotenv
- Frontend: React 18, Vite, Axios, plain CSS (no UI framework, kept intentionally simple)
