import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function UserProjects() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 8;
  const navigate = useNavigate();

  const userId = "671e75d6f17a8a1234567890";

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${API_URL}/projects/${userId}`);
        setProjects(res.data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [API_URL, userId]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?"))
      return;

    try {
      await axios.delete(`${API_URL}/project/${id}`);
      setProjects(projects.filter((proj) => proj._id !== id));
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/user/projects/edit/${id}`);
  };

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((proj) => proj.status === filter);

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const endIndex = startIndex + projectsPerPage;
  const currentProjects = filteredProjects.slice(startIndex, endIndex);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="content-wrapper d-flex justify-content-center align-items-start mt-4 px-2">
      <div
        className="card-dashboard border px-2 bg-light py-2 w-100"
        style={{ maxWidth: "900px" }}
      >
        <h3 className="text-center mb-4 fw-bold">My Projects</h3>

        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
          <div>
            <label className="me-2 fw-semibold">Filter by Status:</label>
            <select
              className="form-select d-inline-block w-auto"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <Link
            to="/user/newproject"
            className="btn btn-success mt-3 mt-lg-0 mt-md-0"
          >
            + Add New Project
          </Link>
        </div>

        {loading ? (
          <p className="text-center text-muted mt-3">Loading projects...</p>
        ) : currentProjects.length === 0 ? (
          <p className="text-center text-muted mt-3">No projects found.</p>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-bordered table-striped align-middle text-center">
                <thead className="table-success">
                  <tr>
                    <th style={{ width: "60px" }}>#</th>
                    <th>Title</th>
                    <th>Status</th>
                    <th style={{ width: "200px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentProjects.map((project, index) => (
                    <tr key={project._id}>
                      <td>{startIndex + index + 1}</td>
                      <td className="text-start">
                        <strong>{project.title}</strong>
                        <br />
                        <small className="text-muted">
                          {project.description}
                        </small>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            project.status === "active"
                              ? "bg-success"
                              : "bg-secondary"
                          }`}
                        >
                          {project.status.charAt(0).toUpperCase() +
                            project.status.slice(1)}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(project._id)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(project._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredProjects.length > projectsPerPage && (
              <div className="d-flex justify-content-center align-items-center mt-1 mb-3 gap-3">
                <button
                  className="btn btn-success btn-sm"
                  onClick={handlePrev}
                  disabled={currentPage === 1}
                >
                  Prev
                </button>

                <button
                  className="btn btn-success btn-sm"
                  onClick={handleNext}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default UserProjects;
