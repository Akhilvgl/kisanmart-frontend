import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);

      const payload = JSON.parse(atob(res.data.token.split(".")[1]));
      const role = payload.role;

      if (role === "USER") navigate("/user/dashboard");
      else if (role === "FARMER") navigate("/farmer/dashboard");
      else if (role === "ADMIN") navigate("/admin/dashboard");

    } catch (err) {
      alert(err.response?.data || "Login failed");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}
    >
      <div className="card shadow p-4" style={{ width: "420px" }}>

        {/* Logo + Brand */}
        <div className="text-center mb-4">
          <img
            src={logo}
            alt="KisanMart"
            style={{ width: "80px" }}
            className="mb-2"
          />
          <h3 className="fw-bold">KisanMart</h3>
          <p className="text-muted mb-0">Farm to Home  - Marketplace</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>Email</label>
          </div>

          <div className="form-floating mb-4">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label>Password</label>
          </div>

          <button className="btn btn-success w-100 mb-3">
            Login
          </button>
        </form>

        {/* Register Link */}
        <div className="text-center">
          <span className="text-muted">Don’t have an account?</span>{" "}
          <button
            className="btn btn-link p-0"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;
