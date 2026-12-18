import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./CSS/Header.css";

const Header = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === "/" && !location.hash;
  const employerColorClass = isLandingPage
    ? "employer-blue"
    : "employer-pink";

  return (
    <header className="public-header">
      <Link className="header-logo" to="/" aria-label="MyJobMag home">
        <h2>MyJobMag</h2>
      </Link>

      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/create-account">Find Jobs</Link>
        <Link to="/create-account">Career Resources</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </nav>

      <div className="header-buttons">
        <Link className="signup-btn" to="/create-account">
          Sign Up
        </Link>
        <Link className="login-btn" to="/create-account">Log In</Link>
        <Link
          className={`employer-btn ${employerColorClass}`}
          to="/create-account"
        >
          Employer
        </Link>
      </div>
    </header>
  );
};

export default Header;
