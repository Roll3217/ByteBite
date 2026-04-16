// Navbar Component
// Main navigation bar for the application

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container flex-between">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          🍔 ByteBite
        </Link>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/menu" className="nav-link">Menu</Link>

          {isAuthenticated ? (
            <>
              <Link to="/orders" className="nav-link">Orders</Link>
              <Link to="/profile" className="nav-link">Profile</Link>

              {/* Admin Link */}
              {user?.role === 'admin' && (
                <Link to="/admin" className="nav-link admin">Admin</Link>
              )}

              {/* Cart Link */}
              <Link to="/cart" className="nav-link cart-badge">
                🛒 Cart
                {itemCount > 0 && <span className="badge">{itemCount}</span>}
              </Link>

              {/* Logout Button */}
              <button onClick={handleLogout} className="btn btn-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
