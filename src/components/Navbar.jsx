import React, { useState } from "react";
import "../styles/Navbar.scss";
import logo from "../assets/icon.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">
          <img src={logo} alt="logo" className="logo-img" />
          ग्रामपंचायत वागधरा
        </div>
        <button
          className="nav-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          <li><a href="#hero">होम</a></li>
          <li><a href="#about">बद्दल</a></li>
          <li><a href="#projects">प्रकल्प</a></li>
          <li><a href="#committee">समिती</a></li>
          <li><a href="#gallery">गॅलरी</a></li>
          <li><a href="#contact">संपर्क</a></li>
        </ul>
        <div className="nav-actions">
          <a href="#" className="btn primary">लॉगिन</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
