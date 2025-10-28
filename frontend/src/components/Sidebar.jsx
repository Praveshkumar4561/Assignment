import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const navLinks = [
    { path: "/user/projects", label: "Projects" },
    { path: "/user/newproject", label: "New Projects", exact: true },
    { path: "/user/tasks", label: "Tasks" },
  ];

  const handleLogout = async () => {
    try {
      await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("userToken");
      navigate("/login");
    }
  };

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <nav className="navbar navbar-light bg-light d-md-none mobile-navbar-toggle">
        <div className="container-fluid">
          <button className="btn btn-outline-success" onClick={toggleSidebar}>
            ☰
          </button>
          <Link className="text-decoration-none text-dark" to="/user/projects">
            User Dashboard
          </Link>
        </div>
      </nav>

      {isOpen && <div className="mobile-overlay" onClick={closeSidebar}></div>}

      <div className={`mobile-sidebar d-md-none ${isOpen ? "open" : ""}`}>
        <div className="p-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Link
              className="text-decoration-none text-dark"
              to="/user/projects"
            >
              User Dashboard
            </Link>
            <button className="btn-close" onClick={closeSidebar}></button>
          </div>
          <div className="list-group list-group-flush">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.exact}
                className={({ isActive }) =>
                  "list-group-item list-group-item-action " +
                  (isActive ? "active" : "")
                }
                onClick={closeSidebar}
              >
                {link.label}
              </NavLink>
            ))}

            <button
              className="list-group-item list-group-item-action text-danger mt-2"
              onClick={() => {
                closeSidebar();
                handleLogout();
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <aside
        className="d-none d-md-block admin-sidebar"
        aria-label="Admin sidebar"
      >
        <div className="p-3">
          <Link to="/user/projects" className="text-decoration-none text-dark">
            User Dashboard
          </Link>
          <div className="list-group list-group-flush mt-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.exact}
                className={({ isActive }) =>
                  "list-group-item list-group-item-action " +
                  (isActive ? "active" : "")
                }
              >
                {link.label}
              </NavLink>
            ))}

            <button
              className="list-group-item list-group-item-action text-danger mt-2"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="content-wrapper"></div>
    </>
  );
}
