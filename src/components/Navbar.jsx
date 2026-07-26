import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  ShoppingBag,
  Search,
  User,
  LogOut,
} from "lucide-react";

export const Navbar = ({ onSearch, toggleCart }) => {
  const { user, profile, logout } = useAuth();
  const { cartItems } = useCart();

  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch(searchTerm);
    } else {
      navigate(`/?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;

    setSearchTerm(value);

    if (onSearch) {
      onSearch(value);
    }
  };

  const isAdmin = profile?.role === "admin";

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span>Boat</span>
      </Link>

      <div className="nav-links">
        <Link
          to="/"
          className={`nav-link ${
            location.pathname === "/" ? "active" : ""
          }`}
        >
          Home
        </Link>

        {user && (
          <Link
            to={isAdmin ? "/admin" : "/dashboard"}
            className={`nav-link ${
              location.pathname === "/dashboard" ||
              location.pathname === "/admin"
                ? "active"
                : ""
            }`}
          >
            Dashboard
          </Link>
        )}

        {isAdmin && (
          <Link
            to="/admin"
            className={`nav-link ${
              location.pathname === "/admin" ? "active" : ""
            }`}
          >
            Admin Panel
          </Link>
        )}
      </div>

      <div className="nav-actions">
        <form
          onSubmit={handleSearchSubmit}
          className="search-bar-container"
        >
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearchChange}
          />

          <Search className="search-icon" size={16} />
        </form>

        <button
          className="nav-btn"
          onClick={toggleCart}
          title="Open Cart"
        >
          <ShoppingBag size={20} />

          {cartCount > 0 && (
            <span className="cart-badge">
              {cartCount}
            </span>
          )}
        </button>

        {user ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <span
              style={{
                fontSize: "0.85rem",
                color: "var(--text-muted)",
              }}
            >
              Hi, {profile?.fullName || user.name || "User"}
            </span>

            <button
              className="nav-btn"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link
            to="/dashboard"
            className="nav-btn"
            title="Login"
          >
            <User size={20} />
          </Link>
        )}
      </div>
    </nav>
  );
};
