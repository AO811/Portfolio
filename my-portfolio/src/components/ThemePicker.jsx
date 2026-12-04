import React, { useEffect, useRef, useState } from "react";
import "./ThemePicker.css";

const palettes = [
  { value: "neon-green", label: "Neon Green", swatch: "green" },
  { value: "blue-gold", label: "Blue & Gold", swatch: "blue-gold" },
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
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.palette = palette;
    root.dataset.mode = mode;
    window.localStorage.setItem("portfolio-palette", palette);
    window.localStorage.setItem("portfolio-mode", mode);
  }, [palette, mode]);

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
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="theme-group theme-mode-group">
          <legend>Appearance</legend>
          <div className="theme-mode-options">
            {modes.map((option) => (
              <button
                key={option}
                type="button"
                className={`theme-mode-option ${mode === option ? "selected" : ""}`}
                aria-pressed={mode === option}
                onClick={() => setMode(option)}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
          {mode === "system" && (
            <p className="theme-hint">Matches your device setting</p>
          )}
        </fieldset>
      </section>
    </div>
  );
}

export default ThemePicker;
