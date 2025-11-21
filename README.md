# 📝 Task Manager - MERN Stack

A full-stack Task Manager web application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## ✨ Features

- 🔐 User authentication with JWT
- ✅ Create, read, update, delete tasks
- 📊 Task status (Pending/Completed)
- 👤 User-specific tasks
- 📱 Responsive design
- 🎨 Modern UI with animations

## 🛠️ Tech Stack

**Frontend:** React, Vite, Axios, React Router  
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs  
**Database:** MongoDB

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Configure environment**
   
   Create `.env` file in `backend/` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

4. **Start the application**
   ```bash
   # Easy way (Windows)
   start-all.bat
   
   # Or manually:
   # Terminal 1 - Backend
   cd backend && npm start
   
   # Terminal 2 - Frontend  
   cd frontend && npm run dev
   ```

5. **Open your browser**
   
   Go to: http://localhost:5173

## 📁 Project Structure

```
task-manager/
├── backend/          # Node.js + Express API
├── frontend/         # React application
├── start-all.bat     # Easy startup script
└── README.md
```

## 🎯 Usage

1. Register a new account
2. Login with your credentials
3. Create, edit, and manage your tasks
4. Toggle task status between Pending/Completed
5. Delete tasks when done

## 🔌 API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/tasks` - Get user tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 📄 License

MIT License

---

**Built with ❤️ using the MERN Stack**