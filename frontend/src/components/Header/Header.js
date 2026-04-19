import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setUserDropdown(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      {/* Top announcement bar */}
      <div className="header-top-bar">
        <div className="top-bar-content">
          <span>✦ Tradition Meets Trend</span>
          <span>✦ Authentic Handloom Collection</span>
          <span>✦ Bridal & Occasion Wear Specialists</span>
        </div>
      </div>

      {/* Main header */}
      <div className="header-main">
        <div className="header-inner">
          {/* Logo */}
          <Link to="/" className="logo-block">
            <div className="logo-emblem">
              <span className="logo-symbol">❋</span>
            </div>
            <div className="logo-text">
              <h1 className="logo-title">Dipa Saree &amp; Blouse Museum</h1>
              <p className="logo-subtitle">Popularly known as Dipa Saree</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            <Link
              to="/"
              className={`nav-link ${isActive("/") ? "active" : ""}`}
            >
              Home
            </Link>
            <Link
              to="/sarees"
              className={`nav-link ${isActive("/sarees") ? "active" : ""}`}
            >
              Latest Sarees
            </Link>
            {user && (
              <Link
                to="/cart"
                className={`nav-link cart-link ${isActive("/cart") ? "active" : ""}`}
              >
                Cart
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </Link>
            )}
            <Link
              to="/contact"
              className={`nav-link ${isActive("/contact") ? "active" : ""}`}
            >
              Contact
            </Link>
          </nav>

          {/* Auth area */}
          <div className="header-actions">
            {!user && (
              <Link to="/login" className="btn-header-login">
                Login
              </Link>
            )}
            {user && (
              <div className="user-menu" ref={dropdownRef}>
                <button
                  className="user-btn"
                  onClick={() => setUserDropdown(!userDropdown)}
                >
                  <span className="user-avatar">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="user-name hide-mobile">
                    {user.name.split(" ")[0]}
                  </span>
                  <span className="dropdown-arrow">▾</span>
                </button>
                {userDropdown && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <strong>{user.name}</strong>
                      <small>{user.phone}</small>
                    </div>
                    <Link to="/orders" className="dropdown-item">
                      My Orders
                    </Link>
                    <Link to="/cart" className="dropdown-item">
                      My Cart{" "}
                      {cartCount > 0 && (
                        <span className="cart-badge">{cartCount}</span>
                      )}
                    </Link>
                    {isAdmin && (
                      <>
                        <hr className="dropdown-divider" />
                        <Link to="/admin" className="dropdown-item admin-link">
                          Admin Dashboard
                        </Link>
                      </>
                    )}
                    <hr className="dropdown-divider" />
                    <button
                      onClick={handleLogout}
                      className="dropdown-item logout"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Hamburger */}
            <button
              className={`hamburger ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <nav className="mobile-nav">
          <Link
            to="/"
            className={`mobile-nav-link ${isActive("/") ? "active" : ""}`}
          >
            🏠 Home
          </Link>
          <Link
            to="/sarees"
            className={`mobile-nav-link ${isActive("/sarees") ? "active" : ""}`}
          >
            🥻 Latest Sarees
          </Link>
          {user && (
            <Link to="/cart" className="mobile-nav-link">
              🛒 Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
          )}
          {user && (
            <Link to="/orders" className="mobile-nav-link">
              📦 My Orders
            </Link>
          )}
          <Link to="/contact" className="mobile-nav-link">
            📞 Contact
          </Link>
          {!user && (
            <Link to="/login" className="mobile-nav-link highlight">
              🔐 Login / Register
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="mobile-nav-link admin">
              ⚙️ Admin Panel
            </Link>
          )}
          {user && (
            <button
              onClick={handleLogout}
              className="mobile-nav-link logout-btn"
            >
              🚪 Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
