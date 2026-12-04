import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import "./index.css";

const savedPalette = window.localStorage.getItem("portfolio-palette");
const savedMode = window.localStorage.getItem("portfolio-mode");
const paletteOptions = ["neon-green", "blue-gold", "solar-ember", "violet-hour"];
document.documentElement.dataset.palette =
  paletteOptions.includes(savedPalette) ? savedPalette : "blue-gold";
document.documentElement.dataset.mode =
  ["system", "dark", "light"].includes(savedMode) ? savedMode : "system";

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
