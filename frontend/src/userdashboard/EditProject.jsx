import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

function EditProject() {
  const API_URL = import.meta.env.VITE_API_URL;
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "active",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await axios.get(`${API_URL}/project/${id}`);
        setFormData({
          title: res.data.title,
          description: res.data.description,
          status: res.data.status,
        });
      } catch (error) {
        console.error("Error fetching project:", error);
        toast.error("Failed to fetch project details.", {
          position: "bottom-right",
        });
      }
    };

    fetchProject();
  }, [id, API_URL]);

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
      const res = await axios.put(`${API_URL}/project/${id}`, {
        title: formData.title,
        description: formData.description,
        status: formData.status,
      });

      if (res.status === 200) {
        toast.success("Project updated successfully!", {
          position: "bottom-right",
          autoClose: 1500,
        });

        setTimeout(() => {
          navigate("/user/projects");
        }, 1000);
      }
    } catch (error) {
      console.error("Error updating project:", error);
      toast.error("Failed to update project. Try again.", {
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
              <h3 className="text-center mb-3 fw-bold">Edit Project</h3>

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
                    Update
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

export default EditProject;
