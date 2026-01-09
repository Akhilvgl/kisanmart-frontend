import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png"; // same logo as login

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });

      alert("Registration successful. Please login.");
      navigate("/");
    } catch (err) {
      alert(err.response?.data || "Registration failed");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}
    >
      <div className="card shadow p-4" style={{ width: "450px" }}>

        {/* Logo + Brand */}
        <div className="text-center mb-4">
          <img
            src={logo}
            alt="KisanMart"
            style={{ width: "80px" }}
            className="mb-2"
          />
          <h3 className="fw-bold">KisanMart</h3>
          <p className="text-muted mb-0">Create your account</p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleRegister}>

          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <label>Name</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Email</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>Password</label>
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="USER">User</option>
              <option value="FARMER">Farmer</option>
            </select>
          </div>

          <button className="btn btn-success w-100 mb-3">
            Register
          </button>
        </form>

        {/* Login Link */}
        <div className="text-center">
          <span className="text-muted">Already have an account?</span>{" "}
          <button
            className="btn btn-link p-0"
            onClick={() => navigate("/")}
          >
            Login
          </button>
        </div>

      </div>
    </div>
  );
}

export default Register;
