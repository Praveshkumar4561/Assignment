import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

function UserDashboard() {
  const API_URL = import.meta.env.VITE_API_URL;

  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "active",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const userId = "671e75d6f17a8a1234567890";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      toast.warning("Please fill all required fields!", {
        position: "bottom-right",
      });
      return;
    }

    setLoading(true);

    try {
      if (editIndex !== null) {
        const updated = [...projects];
        updated[editIndex] = formData;
        setProjects(updated);
        setEditIndex(null);
        navigate("/user/projects");
      } else {
        const res = await axios.post(`${API_URL}/addproject`, {
          userId,
          title: formData.title,
          description: formData.description,
          status: formData.status,
        });

        if (res.status === 201) {
          setProjects([...projects, res.data.project]);
          toast.success("New project added successfully!", {
            position: "bottom-right",
            autoClose: 1500,
          });

          setTimeout(() => {
            navigate("/user/projects");
          }, 1000);
        }
      }

      setFormData({ title: "", description: "", status: "active" });
    } catch (error) {
      console.error("Error adding project:", error);
      toast.error("Failed to add project. Please check backend connection.", {
        position: "bottom-right",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container-fluid py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-12 col-lg-8 card-dashboard">
            <div className="card shadow-sm p-4 mb-4">
              <h3 className="text-center mb-3 fw-bold">
                {editIndex !== null ? "Edit Project" : "Create New Project"}
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter project title"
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
                    placeholder="Enter project description"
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
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-success px-4"
                    disabled={loading}
                  >
                    {loading
                      ? "Saving..."
                      : editIndex !== null
                      ? "Update Project"
                      : "Add Project"}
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

export default UserDashboard;
