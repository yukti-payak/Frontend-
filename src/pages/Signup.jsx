import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext"; 

const API_BASE = import.meta.env.VITE_API_URL;

function Signup() { 
  const navigate = useNavigate();
  const { login } = useAuth(); 
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/api/auth/register`, formData);
      login(res.data.token, res.data.user);
      
      navigate("/");
    } catch (err) {
      const errorMsg = err.response?.data?.msg || "Something went wrong";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}>
        <h4 className="text-center mb-4 text-primary fw-bold">Create an account</h4>
        
        <form onSubmit={handleFormSubmit}>
          <div className="mb-3">
            <label className="form-label">Username *</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Enter username (min 3 characters)"
              value={formData.username}
              onChange={handleInputChange}
              required
              minLength={3}
              disabled={loading}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Email address *</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleInputChange}
              required
              disabled={loading}
            />
          </div>
          
          <div className="mb-4">
            <label className="form-label">Password *</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password (min 6 characters)"
              value={formData.password}
              onChange={handleInputChange}
              required
              minLength={6}
              disabled={loading}
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-100 mb-3" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Creating account...
              </>
            ) : (
              "Sign Up"
            )}
          </button>
          
          <p className="text-center mb-0" style={{ fontSize: "14px" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#007bff", fontWeight: "bold", textDecoration: "none" }}>
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;