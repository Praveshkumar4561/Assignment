import React, { useState } from "react";
import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const Register = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "confirmPassword") {
      setPasswordError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password, confirmPassword } = formData;

    if (!email || !password || !confirmPassword) {
      toast.error("All fields are required!", { position: "bottom-right" });
      return;
    }

    if (password !== confirmPassword) {
      setPasswordError("Password do not match!");
      return;
    }

    try {
      const res = await axios.post(
        `${API_URL}/userregister`,
        { email, password },
        { withCredentials: true }
      );

      if (res.status === 201) {
        toast.success("Registration successful!", {
          position: "bottom-right",
          autoClose: 1000,
          theme: "colored",
        });

        setTimeout(() => {
          navigate("/login");
        }, 1000);
      }
    } catch (err) {
      console.error(err);

      const message =
        err.response?.data?.message || "Registration failed. Try again!";

      if (message.includes("User already exists")) {
        toast.success("User already exists! Please login.", {
          position: "bottom-right",
          autoClose: 1000,
          theme: "colored",
        });
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        toast.error(message, {
          position: "bottom-right",
          autoClose: 2000,
          theme: "colored",
        });
      }
    }
  };

  return (
    <div className="registration-page">
      <div className="container-fluid">
        <div className="row justify-content-center align-items-center">
          <div className="col-12 d-flex justify-content-center align-items-center">
            <div className="login-card border">
              <h2 className="text-center mb-4">User Registration</h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="password-field position-relative mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <span
                    className="password-toggle"
                    style={{
                      position: "absolute",
                      right: "15px",
                      top: "71%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                    }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <FontAwesomeIcon
                      icon={showPassword ? faEyeSlash : faEye}
                      className="text-dark"
                    />
                  </span>
                </div>

                <div className="password-field position-relative mb-3">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm Password
                  </label>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    className="form-control"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <span
                    className="password-toggle"
                    style={{
                      position: "absolute",
                      right: "15px",
                      top: "71%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                    }}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <FontAwesomeIcon
                      icon={showConfirmPassword ? faEyeSlash : faEye}
                      className="text-dark"
                    />
                  </span>
                </div>

                {passwordError && (
                  <p
                    style={{
                      color: "red",
                      fontSize: "0.9rem",
                      marginTop: "-8px",
                      marginBottom: "8px",
                    }}
                  >
                    {passwordError}
                  </p>
                )}

                <button type="submit" className="btn btn-primary w-100 mt-3">
                  Register
                </button>

                <div className="mt-3 text-center">
                  <p>
                    Already have an account? <Link to="/login">Login</Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Register;
