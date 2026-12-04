import "./Projects.css";
import { useState, useEffect, useRef, useCallback } from "react";

import WiresharkImg1 from "../assets/Wireshark1.png";
import EMSImg from "../assets/EMS.png";
import SpotifyImg from "../assets/Spotify.png";
import HotelImg from "../assets/Hotel.png";

function Projects() {
  const projects = [
    {
      title: "Wireshark Network Tracking with Google Maps",
      desc: "Network threat monitoring tool using Python, Tkinter, Folium, and AbuseIPDB+VirusTotal APIs.",
      client: "Personal Project",
      time: "1 Week",
      tech: "Python, Tkinter, Folium, AbuseIPDB API, VirusTotal API",
      img: WiresharkImg1,
      github: "https://github.com/AO811/Wireshark-Network-Tracking-With-Google-Maps",
    },
    {
      title: "Employee Management System",
      desc: "Employee management system built using Java Swing and MySQL.",
      client: "University Project",
      time: "4 Weeks",
      tech: "Java Swing, MySQL",
      img: EMSImg,
      github: "https://github.com/AO811/Employee-Management-System",
    },
    {
      title: "Spotify EDA",
      desc: "Exploratory Data Analysis on Spotify dataset using Pandas, NumPy, Matplotlib, Seaborn.",
      client: "Personal Project",
      time: "1 Week",
      tech: "Python, Pandas, NumPy, Matplotlib, Seaborn",
      img: SpotifyImg,
      github: "https://github.com/AO811/SpotifyEDA",
    },
    {
      title: "MERN Hotel Booking System",
      desc: "A hotel booking system with authentication and booking features.",
      client: "Personal Project",
      time: "2 Weeks",
      tech: "MongoDB, Express, React, Node.js, Bootstrap",
      img: HotelImg,
      github: "https://github.com/AO811/MERN-Hotel-Booking-System",
    },
  ];

  // Add clones (for infinite loop)
  const extendedProjects = [projects[projects.length - 1], ...projects, projects[0]];
  const projectCount = projects.length;

  const [currentIndex, setCurrentIndex] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const isAnimatingRef = useRef(false);
  const currentIndexRef = useRef(1);
  const trackRef = useRef(null);
  const transitionTimeoutRef = useRef(null);

  const finishTransition = useCallback((index) => {
    if (!isAnimatingRef.current) return;

    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }

    if (index === projectCount + 1 || index === 0) {
      const resetIndex = index === 0 ? projectCount : 1;
      currentIndexRef.current = resetIndex;
      setTransitionEnabled(false);
      setCurrentIndex(resetIndex);
      window.requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.getBoundingClientRect();
        }
        window.requestAnimationFrame(() => {
          setTransitionEnabled(true);
          isAnimatingRef.current = false;
          setIsTransitioning(false);
        });
      });
      return;
    }

    isAnimatingRef.current = false;
    setIsTransitioning(false);
  }, [projectCount]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => setPrefersReducedMotion(event.matches);

    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const moveProject = useCallback((direction) => {
    if (prefersReducedMotion) {
      isAnimatingRef.current = false;
      setIsTransitioning(false);
      const realIndex =
        currentIndexRef.current === 0
          ? projectCount
          : currentIndexRef.current === projectCount + 1
            ? 1
            : currentIndexRef.current;
      const nextIndex = realIndex + direction;
      currentIndexRef.current =
        nextIndex < 1 ? projectCount : nextIndex > projectCount ? 1 : nextIndex;
      setCurrentIndex(currentIndexRef.current);
      return;
    }

    if (isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    setIsTransitioning(true);
    currentIndexRef.current += direction;
    setCurrentIndex(currentIndexRef.current);
    transitionTimeoutRef.current = window.setTimeout(
      () => finishTransition(currentIndexRef.current),
      700
    );
  }, [finishTransition, prefersReducedMotion, projectCount]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const autoSlide = window.setInterval(() => moveProject(1), 8000);
    return () => window.clearInterval(autoSlide);
  }, [moveProject]);

  useEffect(() => () => {
    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
    }
  }, []);

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") {
      return;
    }

    finishTransition(currentIndexRef.current);
  };

  useEffect(() => {
    if (!prefersReducedMotion || !isAnimatingRef.current) return;

    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }

    const resetIndex =
      currentIndexRef.current === 0
        ? projectCount
        : currentIndexRef.current === projectCount + 1
          ? 1
          : currentIndexRef.current;
    currentIndexRef.current = resetIndex;
    setTransitionEnabled(false);
    setCurrentIndex(resetIndex);
    isAnimatingRef.current = false;
    setIsTransitioning(false);

    window.requestAnimationFrame(() => {
      if (trackRef.current) {
        trackRef.current.getBoundingClientRect();
      }
      setTransitionEnabled(true);
    });
  }, [currentIndex, prefersReducedMotion, projectCount]);

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="project-slider">
        <div
          ref={trackRef}
          className="project-track"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            transition: transitionEnabled ? "transform 0.6s ease-in-out" : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedProjects.map((project, index) => (
            <div className="project-slide" key={index}>
              <div className="project-image">
                <img src={project.img} alt={project.title} />
              </div>

              <div className="project-details">
                <h3>{project.title}</h3>
                <p className="desc">{project.desc}</p>

                <h4>Project Info</h4>
                <div className="project-info">
                  <div className="project-info-row">
                    <strong>Client</strong>
                    <span>{project.client}</span>
                  </div>
                  <div className="project-info-row">
                    <strong>Completion Time</strong>
                    <span>{project.time}</span>
                  </div>
                  <div className="project-info-row">
                    <strong>Technologies</strong>
                    <span>{project.tech}</span>
                  </div>
                </div>

                <div className="button-group">
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn">
                    <i className="fab fa-github"></i> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="project-selector-container">
        <div className="project-selector">
          <button
            type="button"
            aria-label="Previous project"
            disabled={isTransitioning}
            onClick={() => moveProject(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next project"
            disabled={isTransitioning}
            onClick={() => moveProject(1)}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;
