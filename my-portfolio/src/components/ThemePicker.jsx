import React, { useEffect, useRef, useState } from "react";
import "./ThemePicker.css";

const palettes = [
  {
    value: "neon-green",
    label: "Voltage Garden",
    description: "Neon green + mint",
    swatch: "green",
  },
  {
    value: "blue-gold",
    label: "Gilded Horizon",
    description: "Blue + warm gold",
    swatch: "blue-gold",
  },
  {
    value: "solar-ember",
    label: "Solar Ember",
    description: "Coral + amber",
    swatch: "solar",
  },
  {
    value: "violet-hour",
    label: "Violet Hour",
    description: "Violet + aqua",
    swatch: "violet",
  },
];

const modes = ["system", "dark", "light"];

function getPreference(key, options, fallback) {
  const saved = window.localStorage.getItem(key);
  return options.includes(saved) ? saved : fallback;
}

function ThemePicker() {
  const [palette, setPalette] = useState(() =>
    getPreference("portfolio-palette", palettes.map(({ value }) => value), "blue-gold")
  );
  const [mode, setMode] = useState(() =>
    getPreference("portfolio-mode", modes, "system")
  );
  const [systemDark, setSystemDark] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const isDark = mode === "dark" || (mode === "system" && systemDark);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.palette = palette;
    root.dataset.mode = mode;
    window.localStorage.setItem("portfolio-palette", palette);
    window.localStorage.setItem("portfolio-mode", mode);
  }, [palette, mode]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = (event) => setSystemDark(event.matches);

    preference.addEventListener("change", updateSystemTheme);
    return () => preference.removeEventListener("change", updateSystemTheme);
  }, []);

  const closeOnEscape = (event) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div className="theme-picker">
      <button
        ref={triggerRef}
        type="button"
        className="theme-trigger"
        aria-expanded={isOpen}
        aria-controls="theme-options"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="theme-trigger-icon" aria-hidden="true">◐</span>
        Appearance
      </button>

      <section
        id="theme-options"
        className="theme-panel"
        aria-label="Appearance options"
        hidden={!isOpen}
        onKeyDown={closeOnEscape}
      >
        <div className="theme-panel-heading">
          <div>
            <p className="theme-eyebrow">Make it yours</p>
            <h2>Choose your look</h2>
          </div>
          <button
            type="button"
            className="theme-close"
            aria-label="Close appearance options"
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
        </div>

        <fieldset className="theme-group">
          <legend>Color palette</legend>
          <div className="theme-palette-options">
            {palettes.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`theme-palette-option ${
                  palette === option.value ? "selected" : ""
                }`}
                aria-pressed={palette === option.value}
                onClick={() => setPalette(option.value)}
              >
                <span
                  className={`theme-option-swatch theme-option-swatch--${option.swatch}`}
                  aria-hidden="true"
                />
                <span className="theme-option-copy">
                  <span className="theme-option-label">{option.label}</span>
                  <span className="theme-option-description">{option.description}</span>
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="theme-group theme-mode-group">
          <legend>Light and dark</legend>
          <div className="theme-mode-row">
            <div className="theme-switch-control">
              <span className="theme-mode-label">
                {isDark ? "Dark mode" : "Light mode"}
              </span>
              <label className="theme-switch" htmlFor="theme-mode-toggle">
                <input
                  id="theme-mode-toggle"
                  className="theme-switch-input"
                  type="checkbox"
                  role="switch"
                  aria-label="Dark mode"
                  checked={isDark}
                  onChange={() => setMode(isDark ? "light" : "dark")}
                />
                <svg
                  className="theme-switch-art"
                  viewBox="0 0 69.667 44"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="theme-switch-container-shadow" x="-15%" y="-15%" width="130%" height="140%">
                      <feDropShadow dx="0" dy="1" stdDeviation="1.4" floodColor="#14222d" floodOpacity="0.22" />
                    </filter>
                    <filter id="theme-switch-sun-shadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="0" stdDeviation="2.2" floodColor="#f8e664" floodOpacity="0.4" />
                    </filter>
                    <filter id="theme-switch-moon-shadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="1" stdDeviation="1.4" floodColor="#1b3148" floodOpacity="0.3" />
                    </filter>
                  </defs>
                  <g transform="translate(3.5 3.5)" id="theme-switch-component">
                    <g
                      filter="url(#theme-switch-container-shadow)"
                      transform="matrix(1, 0, 0, 1, -3.5, -3.5)"
                    >
                      <rect
                        id="theme-switch-container"
                        fill="#83cbd8"
                        transform="translate(3.5 3.5)"
                        rx="17.5"
                        height="35"
                        width="60.667"
                      />
                    </g>
                    <g transform="translate(2.333 2.333)" id="theme-switch-button">
                      <g id="theme-switch-sun">
                        <g
                          filter="url(#theme-switch-sun-shadow)"
                          transform="matrix(1, 0, 0, 1, -5.83, -5.83)"
                        >
                          <circle
                            fill="#f8e664"
                            transform="translate(5.83 5.83)"
                            r="15.167"
                            cy="15.167"
                            cx="15.167"
                          />
                        </g>
                        <g transform="matrix(1, 0, 0, 1, -5.83, -5.83)">
                          <path
                            fill="rgba(246,254,247,0.29)"
                            transform="translate(9.33 9.33)"
                            d="M11.667,0A11.667,11.667,0,1,1,0,11.667,11.667,11.667,0,0,1,11.667,0Z"
                          />
                        </g>
                        <circle
                          fill="#fcf4b9"
                          transform="translate(8.167 8.167)"
                          r="7"
                          cy="7"
                          cx="7"
                        />
                      </g>
                      <g id="theme-switch-moon">
                        <g
                          filter="url(#theme-switch-moon-shadow)"
                          transform="matrix(1, 0, 0, 1, -31.5, -5.83)"
                        >
                          <circle
                            fill="#cce6ee"
                            transform="translate(31.5 5.83)"
                            r="15.167"
                            cy="15.167"
                            cx="15.167"
                          />
                        </g>
                        <g id="theme-switch-patches" fill="#a6cad0" transform="translate(-24.415 -1.009)">
                          <circle transform="translate(43.009 4.496)" r="2" cy="2" cx="2" />
                          <circle transform="translate(39.366 17.952)" r="2" cy="2" cx="2" />
                          <circle transform="translate(33.016 8.044)" r="1" cy="1" cx="1" />
                          <circle transform="translate(51.081 18.888)" r="1" cy="1" cx="1" />
                          <circle transform="translate(33.016 22.503)" r="1" cy="1" cx="1" />
                          <circle transform="translate(50.081 10.53)" r="1.5" cy="1.5" cx="1.5" />
                        </g>
                      </g>
                    </g>
                    <g
                      id="theme-switch-cloud"
                      filter="url(#theme-switch-container-shadow)"
                      transform="matrix(1, 0, 0, 1, -3.5, -3.5)"
                    >
                      <path
                        fill="#fff"
                        transform="translate(-3466.47 -160.94)"
                        d="M3512.81,173.815a4.463,4.463,0,0,1,2.243.62.95.95,0,0,1,.72-1.281,4.852,4.852,0,0,1,2.623.519c.034.02-.5-1.968.281-2.716a2.117,2.117,0,0,1,2.829-.274,1.821,1.821,0,0,1,.854,1.858c.063.037,2.594-.049,3.285,1.273s-.865,2.544-.807,2.626a12.192,12.192,0,0,1,2.278.892c.553.448,1.106,1.992-1.62,2.927a7.742,7.742,0,0,1-3.762-.3c-1.28-.49-1.181-2.65-1.137-2.624s-1.417,2.2-2.623,2.2a4.172,4.172,0,0,1-2.394-1.206,3.825,3.825,0,0,1-2.771.774c-3.429-.46-2.333-3.267-2.2-3.55A3.721,3.721,0,0,1,3512.81,173.815Z"
                      />
                    </g>
                    <g fill="#def8ff" transform="translate(3.585 1.325)" id="theme-switch-stars">
                      <path transform="matrix(-1, 0.017, -0.017, -1, 24.231, 3.055)" d="M.774,0,.566.559,0,.539.458.933.25,1.492l.485-.361.458.394L1.024.953,1.509.592.943.572Z" />
                      <path transform="matrix(-0.777, 0.629, -0.629, -0.777, 23.185, 12.358)" d="M1.341.529.836.472.736,0,.505.46,0,.4.4.729l-.231.46L.605.932l.4.326L.9.786Z" />
                      <path transform="matrix(0.438, 0.899, -0.899, 0.438, 23.177, 29.735)" d="M.015,1.065.475.9l.285.365L.766.772l.46-.164L.745.494.751,0,.481.407,0,.293.285.658Z" />
                      <path transform="translate(12.677 0.388) rotate(104)" d="M1.161,1.6,1.059,1,1.574.722.962.607.86,0,.613.572,0,.457.446.881.2,1.454l.516-.274Z" />
                      <path transform="matrix(-0.07, 0.998, -0.998, -0.07, 11.066, 15.457)" d="M.873,1.648l.114-.62L1.579.945,1.03.62,1.144,0,.706.464.157.139.438.7,0,1.167l.592-.083Z" />
                      <path transform="translate(8.326 28.061) rotate(11)" d="M.593,0,.638.724,0,.982l.7.211.045.724.36-.64.7.211L1.342.935,1.7.294,1.063.552Z" />
                      <path transform="translate(5.012 5.962) rotate(172)" d="M.816,0,.5.455,0,.311.323.767l-.312.455.516-.215.323.456L.827.911,1.343.7.839.552Z" />
                      <path transform="translate(2.218 14.616) rotate(169)" d="M1.261,0,.774.571.114.3.487.967,0,1.538.728,1.32l.372.662.047-.749.728-.218L1.215.749Z" />
                    </g>
                  </g>
                </svg>
              </label>
            </div>
            <button
              type="button"
              className={`theme-system-option ${mode === "system" ? "selected" : ""}`}
              aria-pressed={mode === "system"}
              onClick={() => setMode("system")}
            >
              Use system
            </button>
          </div>
          <p className="theme-hint">
            {mode === "system"
              ? `Following your device: ${isDark ? "Dark" : "Light"}`
              : `Using ${isDark ? "dark" : "light"} mode`}
          </p>
        </fieldset>
      </section>
    </div>
  );
}

export default ThemePicker;
