@echo off
echo ========================================
echo   🚀 Task Manager - MERN Stack App
echo ========================================
echo.
echo 🔧 Starting Backend Server...
echo.

cd task-manager-backend
start cmd /k "echo 🔥 Backend Server Starting... && npm start"

timeout /t 3 /nobreak >nul

echo.
echo 🎨 Starting Frontend Server...
echo.

cd ..\task-manager-frontend\TM-Web-Application
start cmd /k "echo ⚡ Frontend Server Starting... && npm run dev"

echo.
echo ========================================
echo   ✅ Both servers are starting!
echo ========================================
echo.
echo 🌐 Backend:  http://localhost:5000
echo 🎨 Frontend: http://localhost:5173
echo.
echo 📝 Your Task Manager is ready!
echo 🎉 Open http://localhost:5173 in your browser
echo.
echo Press any key to exit this window...
pause >nul