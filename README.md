# TaskFlow Pro — MERN Full Stack Task Management Application

An advanced, production-style full-stack task management and productivity web application built with the **MERN stack** (MongoDB, Express.js, React, Node.js), developed during my MERN Full Stack Development internship at **ADHOC NETWORK** (May 2025 – July 2025) and upgraded with authentication, REST APIs, and a complete dashboard UI.

## Features

### Authentication & Security
- User registration and login with **JWT (JSON Web Tokens)**
- Passwords hashed with **bcrypt** before storage
- Protected routes on both backend (auth middleware) and frontend (ProtectedRoute)
- Input validation with `express-validator`
- Centralized error-handling middleware

### Task Management
- Create, read, update and delete (CRUD) tasks
- Task status workflow: **To Do → In Progress → Done**
- Priority levels (low / medium / high), categories and due dates
- **Search, filtering** (status, priority, category), **sorting and pagination**
- Dashboard with task statistics and completion progress bar
- Each user can access only their own tasks (ownership checks)

### Frontend
- React single-page application with React Router
- Pages: Login, Register, Dashboard, Tasks
- Reusable components: Navbar, TaskCard, TaskForm, ProtectedRoute
- Auth state managed with React Context
- API service layer with Axios and automatic JWT header injection
- Responsive, clean UI

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React 18, React Router, Axios, CSS |
| Backend | Node.js, Express.js, Morgan, CORS |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Validation | express-validator |
| Dev Tools | Nodemon, dotenv |

## Architecture

```
React Frontend (port 3000)
        │  Axios + JWT Bearer token
        ▼
Express REST API (port 5000)
  routes → middleware (auth, validation) → controllers
        │
        ▼
MongoDB (Mongoose models: User, Task)
```

## Folder Structure

```
MERN-Full-Stack-Development-ADHOC/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/              # authController, taskController
│   ├── middleware/               # auth, error handling, validation
│   ├── models/                   # User, Task schemas
│   ├── routes/                   # authRoutes, taskRoutes
│   ├── utils/generateToken.js    # JWT helper
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # API entry point
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/           # Navbar, TaskCard, TaskForm, ProtectedRoute
    │   ├── context/AuthContext.js
    │   ├── pages/                # Login, Register, Dashboard, Tasks
    │   ├── services/api.js       # Axios API layer
    │   ├── App.js
    │   ├── index.js
    │   └── styles.css
    └── package.json
```

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/profile` | Private | Get current user profile |
| PUT | `/api/auth/profile` | Private | Update profile / password |

### Tasks
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/tasks` | Private | List tasks (filters, search, pagination) |
| POST | `/api/tasks` | Private | Create a task |
| GET | `/api/tasks/stats` | Private | Dashboard statistics |
| GET | `/api/tasks/:id` | Private | Get a single task |
| PUT | `/api/tasks/:id` | Private | Update a task |
| DELETE | `/api/tasks/:id` | Private | Delete a task |

Example: `GET /api/tasks?status=todo&priority=high&search=report&page=1&limit=10`

## Setup & Run Guidelines

### Prerequisites
- Node.js (v16+), npm
- MongoDB running locally, or a MongoDB Atlas connection string

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env   # then edit values
npm run dev            # development (nodemon)
# or: npm start
```
API runs at `http://localhost:5000` — health check: `GET /api/health`

### 2. Frontend
```bash
cd frontend
npm install
npm start
```
App runs at `http://localhost:3000` (API requests are proxied to port 5000).

### Environment Variables (`backend/.env`)
| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | API port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/taskflow` |
| `JWT_SECRET` | Secret key for signing tokens | `a_long_random_secret` |
| `JWT_EXPIRE` | Token expiry | `7d` |
| `CLIENT_URL` | Frontend origin (CORS) | `http://localhost:3000` |

## Future Enhancements
- Email verification and password reset
- Team workspaces and task assignment
- File attachments and comments on tasks
- Real-time updates with Socket.io
- Dark mode and drag-and-drop Kanban board
- Deployment: frontend on Vercel/Netlify, backend on Render, database on MongoDB Atlas

## Author

**Tarunkumar Savu**
- MCA Scholar, Andhra University
- LinkedIn: https://www.linkedin.com/in/tarun-kumar-savu-730311384/
- GitHub: https://github.com/tarunsavu-star

Built as part of the MERN Full Stack Development internship at ADHOC NETWORK.
