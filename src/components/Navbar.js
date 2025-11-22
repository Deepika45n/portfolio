import React, { useState, useEffect } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <a href="#summary">Deepika</a>
        </div>
        <ul className="nav-menu">
          <li><a href="#summary" className="nav-link">Home</a></li>
          <li><a href="#education" className="nav-link">Education</a></li>
          <li><a href="#skills" className="nav-link">Skills</a></li>
          <li><a href="#projects" className="nav-link">Projects</a></li>
          <li><a href="#achievements" className="nav-link">Achievements</a></li>
          <li><a href="#activities" className="nav-link">Activities</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;