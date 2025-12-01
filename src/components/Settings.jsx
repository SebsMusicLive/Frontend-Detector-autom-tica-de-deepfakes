import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  const handleThemeToggle = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.setAttribute("data-theme", newMode ? "dark" : "light");
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  return (
    <div className="settings-wrapper">
      <div className="settings-card">
        <h2>⚙️ Configuración</h2>

        <div className="setting-item">
          <span>Tema oscuro</span>
          <label className="switch">
            <input type="checkbox" checked={darkMode} onChange={handleThemeToggle} />
            <span className="slider"></span>
          </label>
        </div>

        <button onClick={() => navigate("/upload")} className="btn-back">
          ← Volver
        </button>
      </div>
    </div>
  );
}

export default Settings;
