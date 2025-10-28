import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function UserTask() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 8;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(`${API_URL}/tasks`);
        console.log("Fetched all tasks:", res.data);
        setTasks(res.data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [API_URL]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await axios.delete(`${API_URL}/task/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/user/tasks/edit/${id}`);
  };

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  const startIndex = (currentPage - 1) * tasksPerPage;
  const endIndex = startIndex + tasksPerPage;
  const currentTasks = filteredTasks.slice(startIndex, endIndex);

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
        <h3 className="text-center mb-4 fw-bold">My Tasks</h3>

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
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <Link
            to="/user/tasks/create"
            className="btn btn-success mt-3 mt-lg-0 mt-md-0"
          >
            + Add New Task
          </Link>
        </div>

        {loading ? (
          <p className="text-center text-muted mt-3">Loading tasks...</p>
        ) : currentTasks.length === 0 ? (
          <p className="text-center text-muted mt-3">No tasks found.</p>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-bordered table-striped align-middle text-center">
                <thead className="table-success">
                  <tr>
                    <th style={{ width: "60px" }}>#</th>
                    <th>Title or Project name</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th style={{ width: "200px" }}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentTasks.map((task, index) => (
                    <tr key={task._id}>
                      <td>{startIndex + index + 1}</td>
                      <td className="text-center">
                        <strong>{task.title}</strong>
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            task.status === "todo"
                              ? "bg-secondary"
                              : task.status === "in-progress"
                              ? "bg-warning text-dark"
                              : "bg-success"
                          }`}
                        >
                          {task.status.charAt(0).toUpperCase() +
                            task.status.slice(1)}
                        </span>
                      </td>
                      <td>
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "-"}
                      </td>

                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(task._id)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(task._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredTasks.length > tasksPerPage && (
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

export default UserTask;
