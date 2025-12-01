import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Upload.css";

function Upload() {
  const [file, setFile] = useState(null);
  const [resultado, setResultado] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [dragActive, setDragActive] = useState(false); // ✅ nuevo estado
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, [navigate]);

  useEffect(() => {
    document.body.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResultado("");
  };

  // ✅ funciones para manejar el arrastre
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setResultado("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Por favor selecciona un archivo");
      return;
    }

    setLoading(true);
    setResultado("⏳ Analizando archivo...");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/deepfakes/analyze", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Error al analizar el archivo");

      if (data.prediction) {
        const porcentaje = (data.confidence * 100).toFixed(2);
        setResultado(
          data.prediction === "fake"
            ? `⚠️ La imagen parece un DEEPFAKE\nConfianza: ${porcentaje}%`
            : `✅ La imagen parece REAL\nConfianza: ${porcentaje}%`
        );
      } else {
        setResultado(JSON.stringify(data, null, 2));
      }
    } catch (error) {
      console.error("Error al subir archivo:", error);
      setResultado("❌ Error de conexión con el servidor o análisis fallido.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className={`upload-page ${darkMode ? "dark" : ""}`}>
      {/* 🔹 Navbar */}
      <nav className="navbar">
        <h1 className="navbar-title">DeepFake Detector</h1>
        <div className="navbar-actions">
          <button className="history-button" onClick={() => navigate("/history")}>📈 Historial</button>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title="Cambiar tema"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
          <div className="profile-container">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
              alt="Perfil"
              className="profile-pic"
              onClick={() => setMenuOpen(!menuOpen)}
            />
            {menuOpen && (
              <div className="dropdown-menu">
                <button onClick={() => navigate("/settings")}>⚙️ Ajustes</button>
                <button onClick={handleLogout}>🚪 Cerrar sesión</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* 🔹 Contenido */}
      <div className="upload-wrapper">
        <div className="upload-card">
          <h2 className="title">Analizador de Deepfakes</h2>

          {/* ✅ drag & drop añadido aquí */}
          <form
            onSubmit={handleSubmit}
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`upload-form ${dragActive ? "drag-active" : ""}`}
          >
            <label htmlFor="file" className={`file-label ${dragActive ? "drag-active" : ""}`}>
              {file ? (
                <span>{file.name}</span>
              ) : (
                <span>📂 Arrastra y suelta una imagen aquí o haz clic para seleccionar</span>
              )}
              <input type="file" id="file" onChange={handleFileChange} accept="image/*" />
            </label>

            <button type="submit" className="btn-upload" disabled={loading}>
              {loading ? "Analizando..." : "Subir y Analizar"}
            </button>
          </form>

          {resultado && (
            <div
              className={`resultado ${
                resultado.includes("DEEPFAKE") ? "fake" : "real"
              }`}
            >
              <pre>{resultado}</pre>
            </div>
          )}
        </div>
      </div>

      {/* 🔹 Botón de WhatsApp */}
      <button
        className="whatsapp-button"
        onClick={() =>
          window.open(
            "https://wa.me/573?text=¡Hola!%20Necesito%20ayuda%20con%20el%20detector%20de%20deepfakes.",
            "_blank"
          )
        }
      >
        <span className="whatsapp-icon">💬</span> Contáctanos
      </button>
    </div>
  );
}

export default Upload;
