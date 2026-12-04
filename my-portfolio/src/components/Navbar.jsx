import React, { useState, useEffect } from "react";
import ThemePicker from "./ThemePicker";
import "./Navbar.css";

function Navbar({ refs }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Update active link on scroll
  useEffect(() => {
    const sections = [
      { id: "home", ref: refs.homeRef },
      { id: "about", ref: refs.aboutRef },
      { id: "projects", ref: refs.projectsRef },
      { id: "research", ref: refs.researchRef },
      { id: "contact", ref: refs.contactRef },
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      sections.forEach(({ id, ref }) => {
        if (ref.current) {
          const offsetTop = ref.current.offsetTop;
          const offsetHeight = ref.current.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [refs]);

  // Scroll to section on click
  const scrollToSection = (ref) => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    ref.current.scrollIntoView({ behavior });
    setOpen(false); // close mobile menu
  };

  return (
    <nav className="navbar">
      <h1 className="logo">A B H I K &nbsp; D A S</h1>

      <div id="primary-navigation" className={`nav-links ${open ? "open" : ""}`}>
        <button
          className={active === "home" ? "active" : ""}
          onClick={() => scrollToSection(refs.homeRef)}
        >
          Home
        </button>
        <button
          className={active === "about" ? "active" : ""}
          onClick={() => scrollToSection(refs.aboutRef)}
        >
          About
        </button>
        <button
          className={active === "projects" ? "active" : ""}
          onClick={() => scrollToSection(refs.projectsRef)}
        >
          Projects
        </button>
        <button
          className={active === "research" ? "active" : ""}
          onClick={() => scrollToSection(refs.researchRef)}
        >
          Research
        </button>
        <button
          className={active === "contact" ? "active" : ""}
          onClick={() => scrollToSection(refs.contactRef)}
        >
          Contact
        </button>
        <ThemePicker />
      </div>

      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        className={`hamburger ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}

export default Navbar;
