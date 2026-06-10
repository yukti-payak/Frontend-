import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DASHBOARD_URL = import.meta.env.VITE_DASHBOARD_URL;

function Navbar() { 
  const navigate = useNavigate();
  const { token, user, logout } = useAuth(); 

  const handleDashboardClick = () => {
    if (token) {
      window.location.href = DASHBOARD_URL;
    } else {
      navigate("/login");
    }
  };

  const handleLogout = () => {
    logout(); 
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg border-bottom p-3" style={{ backgroundColor: "white" }}>
      <div className="container on-nav">
        <Link className="navbar-brand" to="/">
          <img style={{ width: "150px" }} alt="logo" src="/media/images/logo1.svg"/>
        </Link>

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav text-center">
            <li className="nav-item mx-2"><Link className="nav-link" to="/about">About</Link></li>
            <li className="nav-item mx-2"><Link className="nav-link" to="/product">Product</Link></li>
            <li className="nav-item mx-2"><Link className="nav-link" to="/pricing">Pricing</Link></li>
            <li className="nav-item mx-2"><Link className="nav-link" to="/support">Support</Link></li>

            <li className="nav-item mx-2 my-2">
              <button className="btn btn-primary" onClick={handleDashboardClick}>
                Dashboard
              </button>
            </li>

            {token && user ? (
              <>
                <li className="nav-item mx-2 my-2 d-flex align-items-center">
                  <span className="text-muted me-2">Welcome, {user.username}!</span>
                </li>
                <li className="nav-item mx-2 my-2">
                  <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <li className="nav-item mx-2 my-2">
                <Link className="btn btn-outline-primary" to="/login">
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;