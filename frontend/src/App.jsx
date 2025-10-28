import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import Login from "./components/Login";
import Register from "./components/Register";
import UserDashboard from "./userdashboard/UserDashboard";
import User from "./User";
import UserProjects from "./userdashboard/UserProjects";
import EditProject from "./userdashboard/EditProject";
import UserTask from "./userdashboard/UserTask";
import TaskCreate from "./userdashboard/TaskCreate";
import TaskEdit from "./userdashboard/TaskEdit";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/user"
          element={
            <ProtectedRoute>
              <User />
            </ProtectedRoute>
          }
        >
          <Route path="newproject" element={<UserDashboard />} />
          <Route path="projects" element={<UserProjects />} />
          <Route path="projects/edit/:id" element={<EditProject />} />
          <Route path="tasks" element={<UserTask />} />
          <Route path="tasks/create" element={<TaskCreate />} />
          <Route path="tasks/edit/:id" element={<TaskEdit />} />
        </Route>

        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
