import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Droplet, Menu, X } from "lucide-react";
import "../styles/Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <Droplet size={30} color="#DC2626" />
        <h2>Blood Donor Connect</h2>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <div className={`navbar-content ${menuOpen ? "active" : ""}`}>

       <div className="navbar-links">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>
          <Link to="/how-it-works" onClick={closeMenu}>How It Works</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </div>

        <div className="navbar-buttons">
          <Link to="/login" className="login-btn" onClick={closeMenu}>
            Login
          </Link>

          <Link to="/register" className="register-btn" onClick={closeMenu}>
            Become a Donor
          </Link>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;