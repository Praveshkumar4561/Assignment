import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

function TaskCreate() {
  const API_URL = import.meta.env.VITE_API_URL;

  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    projectId: "",
    title: "",
    description: "",
    status: "todo",
    dueDate: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const userId = "671e75d6f17a8a1234567890";

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${API_URL}/projects/${userId}`);
        setProjects(res.data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };
    fetchProjects();
  }, [API_URL, userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.projectId || !formData.title || !formData.description) {
      toast.warning("Please fill all required fields!", {
        position: "bottom-right",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/addtask`, formData);

      if (res.status === 201) {
        toast.success("New task added successfully!", {
          position: "bottom-right",
          autoClose: 1500,
        });

        setTimeout(() => {
          navigate("/user/tasks");
        }, 1000);
      }
    } catch (error) {
      console.error("Error adding task:", error);
      toast.error("Failed to add task. Please check backend connection.", {
        position: "bottom-right",
      });
    } finally {
      setLoading(false);
      setFormData({
        projectId: "",
        title: "",
        description: "",
        status: "todo",
        dueDate: "",
      });
    }
  };

  useEffect(() => {
    if (projects.length === 1) {
      setFormData((prev) => ({ ...prev, projectId: projects[0]._id }));
    }
  }, [projects]);

  return (
    <div className="content-wrapper">
      <div className="container-fluid py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-12 col-lg-8 card-dashboard">
            <div className="card shadow-sm p-4 mb-4">
              <h3 className="text-center mb-3 fw-bold">Create New Task</h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Select Project
                  </label>
                  <select
                    className="form-select"
                    name="projectId"
                    value={formData.projectId}
                    onChange={handleChange}
                  >
                    <option value="">-- Select Project --</option>
                    {projects.map((proj) => (
                      <option key={proj._id} value={proj._id}>
                        {proj.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter task title"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter task description"
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    className="form-select"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Due Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-success px-4"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Add Task"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

export default TaskCreate;
