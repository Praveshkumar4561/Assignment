# MERN Stack Project Management App

A full-stack **Project Management Tool** built using **Node.js, Express.js, MongoDB**, and **React.js (with Vite and Bootstrap)**.  
This application allows users to register, log in securely, create projects, and manage tasks within a modern and responsive dashboard.

---

## Tech Stack

### Frontend

- React.js 19.1.1 (with Vite)
- Bootstrap 5 for responsive UI
- React Router DOM for navigation
- Axios for API communication
- React Toastify for notifications
- dotenv for environment variables

### Backend

- Node.js
- Express.js (server and routing)
- MongoDB with Mongoose ORM
- bcrypt.js for password hashing
- jsonwebtoken (JWT) for authentication
- dotenv for environment variables
- cors for cross-origin access

---

## Core Features

- User Authentication (Register / Login using JWT)
- Project Management (Create, edit, and view user-specific projects)
- Task Management (Add, edit, and track project tasks)
- Protected Routes – users must log in to access their dashboard
- Responsive Dashboard UI built with Bootstrap
- MongoDB Integration with seeder script for sample data
- RESTful APIs built with Express.js

---

## Folder Structure

ProjectRoot/
│
├── backend/
│ ├── main.js
│ ├── config/
│ │ └── dbConnect.js
│ ├── models/
│ │ ├── userModel.js
│ ├── routes/
│ │ ├── router.js
│ └── seeder.js
│
├── frontend/
│ ├── index.html
│ ├── vite.config.js
│ ├── src/
│ │ ├── App.jsx
│ │ ├── components/
│ │ ├── userdashboard/
│ │ ├── assets/
│ │ └── styles/
│
└── README.md
