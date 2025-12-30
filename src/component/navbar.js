import React from "react";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left section */}
      <div className="navbar-left">
        <div className="logo">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">EduPath</span>
        </div>

        <ul className="nav-links">
          <li>Courses</li>
          <li>Institutions</li>
          <li>Online Degrees</li>
          <li>Explore Roles</li>
        </ul>
      </div>

      {/* Center search */}
      <div className="navbar-center">
        <input
          type="text"
          placeholder="Search courses, topics..."
          className="search-input"
        />
      </div>

      {/* Right section */}
      <div className="navbar-right">
        <button className="icon-btn">💬</button>
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;
