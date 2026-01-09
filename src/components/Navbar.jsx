import LogoutButton from "./LogoutButton";
import { useNavigate } from "react-router-dom";

function Navbar({ title }) {
  const navigate = useNavigate();

  // Decode JWT token from localStorage to get role
  const token = localStorage.getItem("token");
  let role = null;

  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      role = payload.role; // "USER", "FARMER", "ADMIN"
    } catch (err) {
      console.error("Invalid token", err);
    }
  }

  return (
    <nav className="navbar navbar-dark bg-dark px-3 d-flex justify-content-between">
      <span className="navbar-brand">{title}</span>

      <div>
        {/* User navigation */}
        {role === "USER" && (
          <>
            <button
              className="btn btn-outline-light me-2"
              onClick={() => navigate("/user/dashboard")}
            >
              Products
            </button>
            <button
              className="btn btn-outline-light me-3"
              onClick={() => navigate("/user/orders")}
            >
              My Orders
            </button>
          </>
        )}

        {/* Farmer navigation */}
        {role === "FARMER" && (
          <>
            <button
              className="btn btn-outline-light me-2"
              onClick={() => navigate("/farmer/dashboard")}
            >
              My Products
            </button>
            <button
              className="btn btn-outline-light me-3"
              onClick={() => navigate("/farmer/orders")}
            >
              Orders
            </button>
          </>
        )}

        {/* Admin navigation */}
        {role === "ADMIN" && (
          <>
            <button
              className="btn btn-outline-light me-2"
              onClick={() => navigate("/admin/dashboard")}
            >
              Dashboard
            </button>
            <button
              className="btn btn-outline-light me-2"
              onClick={() => navigate("/admin/farmers")}
            >
              Farmers
            </button>
            <button
              className="btn btn-outline-light me-2"
              onClick={() => navigate("/admin/products")}
            >
              Products
            </button>
            <button
              className="btn btn-outline-light me-3"
              onClick={() => navigate("/admin/orders")}
            >
              Orders
            </button>
          </>
        )}

        <LogoutButton />
      </div>
    </nav>
  );
}

export default Navbar;
