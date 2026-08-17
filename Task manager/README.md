# TaskFlow — MERN Stack Task Manager

A full-featured, production-ready Task Manager web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Features JWT authentication, authorization, CRUD operations, filtering, sorting, search, and a real-time statistics dashboard.

![TaskFlow](https://img.shields.io/badge/Stack-MERN-blueviolet) ![License](https://img.shields.io/badge/License-MIT-green) ![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js 18, Vite, React Router, Axios, React Hot Toast |
| **Backend** | Node.js, Express.js, JWT, bcryptjs, express-validator |
| **Database** | MongoDB (Mongoose ODM) |
| **Styling** | Custom CSS (Dark Theme, Glassmorphism, Animations) |

## ✨ Features

### Authentication & Authorization
- 🔐 User Registration with email validation and password hashing (bcrypt)
- 🔑 User Login with JWT token generation
- 🛡️ Protected routes with JWT middleware
- 👤 Authorization — users can only access their own tasks
- 🚪 Secure Logout (client-side token removal)

### Task Management (CRUD)
- ✅ Create tasks with title, description, priority, and due date
- 📖 View all tasks or single task
- ✏️ Edit task details via modal popup
- 🗑️ Delete individual tasks
- 🧹 Bulk delete all completed tasks
- 🔄 Toggle task completion status

### Filtering, Searching & Sorting
- 🔍 Search tasks by title or description
- 📊 Filter by status (All / Pending / Completed)
- 🏷️ Filter by priority (Low / Medium / High)
- 📅 Sort by Newest, Oldest, Priority, Due Date

### Statistics Dashboard
- 📈 Total Tasks count
- ✅ Completed Tasks count
- ⏳ Pending Tasks count
- ⚠️ Overdue Tasks count
- 📊 Completion rate percentage

### UI/UX
- 🌙 Premium dark theme with gradient accents
- 💎 Glassmorphism design elements
- ✨ Smooth animations and micro-interactions
- 📱 Fully responsive (mobile-first)
- 🔔 Toast notifications for all actions
- ⏳ Loading states during API calls
- 🎨 Color-coded priority indicators

## 📁 Project Structure

```
Task manager/
├── backend/
│   ├── config/db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register, Login, GetMe
│   │   └── taskController.js      # CRUD, Toggle, Stats
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification
│   │   ├── errorMiddleware.js     # Centralized error handling
│   │   └── validationMiddleware.js # Input validation
│   ├── models/
│   │   ├── User.js                # User schema + methods
│   │   └── Task.js                # Task schema + indexes
│   ├── routes/
│   │   ├── authRoutes.js          # Auth endpoints
│   │   └── taskRoutes.js          # Task endpoints
│   ├── server.js                  # Express app entry
│   ├── .env                       # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/              # Login & Register pages
│   │   │   └── Dashboard/         # Dashboard, Stats, Tasks
│   │   ├── context/
│   │   │   ├── AuthContext.jsx    # Authentication state
│   │   │   └── TaskContext.jsx    # Tasks state & operations
│   │   ├── services/api.js        # Axios instance & API calls
│   │   ├── App.jsx                # Routes & providers
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Global design system
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🔌 API Documentation

### Auth Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| `POST` | `/api/auth/register` | Register new user | ❌ |
| `POST` | `/api/auth/login` | Login user | ❌ |
| `GET` | `/api/auth/me` | Get current user profile | ✅ |

### Task Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| `GET` | `/api/tasks` | Get all tasks (supports query params) | ✅ |
| `GET` | `/api/tasks/:id` | Get single task | ✅ |
| `POST` | `/api/tasks` | Create new task | ✅ |
| `PUT` | `/api/tasks/:id` | Update task | ✅ |
| `DELETE` | `/api/tasks/:id` | Delete task | ✅ |
| `DELETE` | `/api/tasks/completed/all` | Delete all completed tasks | ✅ |
| `PATCH` | `/api/tasks/:id/toggle` | Toggle task completion | ✅ |
| `GET` | `/api/tasks/stats/summary` | Get task statistics | ✅ |

### Query Parameters for `GET /api/tasks`

| Parameter | Values | Description |
|-----------|--------|-------------|
| `status` | `pending`, `completed` | Filter by completion status |
| `priority` | `low`, `medium`, `high` | Filter by priority level |
| `search` | string | Search in title & description |
| `sort` | `newest`, `oldest`, `priority`, `dueDate` | Sort order |

### Request/Response Examples

**Register:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "data": {
    "user": { "id": "...", "name": "John Doe", "email": "john@example.com" },
    "token": "eyJhbGciOi..."
  }
}
```

**Create Task:**
```json
POST /api/tasks
Headers: { Authorization: "Bearer <token>" }
{
  "title": "Complete project report",
  "description": "Finish the MERN stack documentation",
  "priority": "high",
  "dueDate": "2026-08-20"
}
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js >= 18
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/your-username/task-manager-mern.git
cd task-manager-mern
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file (or edit the existing one):
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/taskmanager
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=30d
NODE_ENV=development
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required, max 50),
  email: String (required, unique, lowercase),
  password: String (required, min 6, hashed with bcrypt),
  timestamps: true
}
```

### Task Model
```javascript
{
  title: String (required, max 100),
  description: String (optional, max 500),
  priority: Enum ['low', 'medium', 'high'] (default: 'medium'),
  dueDate: Date (optional),
  completed: Boolean (default: false),
  user: ObjectId (ref: 'User', required),
  timestamps: true
}
```

## 🔒 Authentication & Authorization Flow

1. **Registration**: User submits name, email, password → password is hashed with bcrypt (12 salt rounds) → user is saved to MongoDB → JWT token is generated and returned
2. **Login**: User submits email and password → credentials are validated → password is compared using bcrypt → JWT token is generated and returned
3. **Protected Routes**: Every request includes `Authorization: Bearer <token>` header → JWT middleware verifies the token → user is attached to the request object
4. **Authorization**: Before any task operation (read/update/delete), the middleware checks if `task.user === req.user._id` → prevents access to other users' data

## 🌐 Deployment

### Frontend → Vercel / Netlify
```bash
cd frontend
npm run build
# Deploy the 'dist' folder
```

### Backend → Render / Railway
- Set environment variables in the hosting platform dashboard
- Deploy from GitHub repository

### Database → MongoDB Atlas
- Create a free cluster at [mongodb.com](https://www.mongodb.com/atlas)
- Get the connection string and add it to `.env`

## 📄 License

MIT License — feel free to use this project for learning and personal use.
