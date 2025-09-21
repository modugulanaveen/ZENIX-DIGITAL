import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/Zenix logo.png";
import "./Navbar.css";

export default function Navbar() {
  const [helpOpen, setHelpOpen] = useState(false);
  const helpRef = useRef(null);

  // Close help menu on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (helpRef.current && !helpRef.current.contains(e.target) && !e.target.closest(".menu-toggle")) {
        setHelpOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      {/* Top row: branding + hamburger */}
      <div className="nav-top">
        <div className="branding">
          <img src={logo} alt="Zenix logo" className="logo-bg" />
          <Link to="/" className="brand-title">Zenix Digital Solutions</Link>
        </div>

        {/* Hamburger (always visible now) */}
        <button
          className="menu-toggle"
          aria-expanded={helpOpen}
          aria-label="Open help menu"
          onClick={() => setHelpOpen(prev => !prev)}
        >
          {helpOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Main navigation links */}
      <div className="main-links">
        <Link to="/" onClick={() => setHelpOpen(false)}>Home</Link>
        <Link to="/services" onClick={() => setHelpOpen(false)}>Services</Link>
        <Link to="/about" onClick={() => setHelpOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setHelpOpen(false)}>Contact</Link>
      </div>

      {/* Help dropdown menu (controlled by hamburger) */}
      <div ref={helpRef} className={`help-menu ${helpOpen ? "open" : ""}`}>
        <Link to="/help" onClick={() => setHelpOpen(false)}>Help</Link>
        <Link to="/support" onClick={() => setHelpOpen(false)}>Support</Link>
        <Link to="/pricing" onClick={() => setHelpOpen(false)}>Pricing</Link>
      </div>
    </nav>
  );
}
