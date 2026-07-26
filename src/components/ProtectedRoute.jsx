import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, useNavigate, useLocation } from "react-router-dom";

export const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, profile, loading, login, signup } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  const isAdmin = profile?.role === "admin";

  useEffect(() => {
    if (!user || loading) return;
    if (location.pathname === "/admin") return;

    if (isAdmin) {
      navigate("/admin", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  }, [user, profile, loading, isAdmin, navigate, location.pathname]);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "60vh",
        }}
      >
        <div className="spinner">Loading Session...</div>
      </div>
    );
  }

  if (!user) {
    const handleAuthSubmit = async (e) => {
      e.preventDefault();
      setError("");

      try {
        if (isSignUp) {
          await signup(email, password, name);
        } else {
          await login(email, password);
        }
      } catch (err) {
        setError(err.message || "Authentication failed");
      }
    };

    return (
      <div
        className="modal-overlay"
        style={{
          position: "relative",
          minHeight: "80vh",
          background: "transparent",
        }}
      >
        <div
          className="modal-content"
          style={{
            boxShadow: "none",
            border: "1px solid var(--border)",
          }}
        >
          <h2 className="modal-title">
            {isSignUp ? "Create Account" : "Account Login"}
          </h2>

          {error && (
            <div
              style={{
                color: "var(--error)",
                marginBottom: "1rem",
                textAlign: "center",
                fontSize: "0.9rem",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleAuthSubmit}>
            {isSignUp && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "1rem" }}
            >
              {isSignUp ? "Sign Up" : "Login"}
            </button>
          </form>

          <div className="form-switch-prompt">
            {isSignUp
              ? "Already have an account? "
              : "Don't have an account? "}

            <span
              className="form-switch-link"
              onClick={() => {
                setError("");
                setIsSignUp(!isSignUp);
              }}
            >
              {isSignUp ? "Login" : "Sign Up"}
            </span>
          </div>
        </div>
      </div>
    );
  }
  if (requireAdmin && !isAdmin) {
    return (
      <Navigate to="/dashboard" replace />
    );
  }

  return children;
};