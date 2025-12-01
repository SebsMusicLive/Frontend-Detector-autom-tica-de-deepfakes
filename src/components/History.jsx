import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { useNavigate } from "react-router-dom";
import "./History.css";

function History() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Datos falsos de prueba
  const data = [
    { id: 1, filename: "real_1.jpg", prediction: "real", confidence: 0.94, date: "2025-11-09" },
    { id: 2, filename: "fake_1.png", prediction: "fake", confidence: 0.87, date: "2025-11-09" },
    { id: 3, filename: "fake_2.jpg", prediction: "fake", confidence: 0.91, date: "2025-11-10" },
    { id: 4, filename: "real_2.png", prediction: "real", confidence: 0.89, date: "2025-11-10" },
    { id: 5, filename: "fake_3.jpg", prediction: "fake", confidence: 0.96, date: "2025-11-11" },
  ];

  const total = data.length;
  const reales = data.filter((x) => x.prediction === "real").length;
  const falsos = data.filter((x) => x.prediction === "fake").length;
  const precision = ((reales / total) * 100).toFixed(1);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const COLORS = ["#36A2EB", "#FF6384"];

  return (
    <div className={`history-page ${darkMode ? "dark" : ""}`}>
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="navbar-title">📊 Historial de Análisis</h1>
        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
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
                <button onClick={() => navigate("/")}>🚪 Cerrar sesión</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Contenido */}
      <div className="history-content">
        <div className="summary-card">
          <h2>Resumen general</h2>
          <p><strong>Total analizados:</strong> {total}</p>
          <p><strong>Precisión estimada:</strong> {precision}%</p>

          <div className="charts-container">
            <ResponsiveContainer width="45%" height={250}>
              <BarChart data={[{ name: "Reales", value: reales }, { name: "DeepFakes", value: falsos }]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            <ResponsiveContainer width="45%" height={250}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Reales", value: reales },
                    { name: "DeepFakes", value: falsos },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabla de registros */}
        <div className="records-card">
          <h3>📁 Registros recientes</h3>
          <table>
            <thead>
              <tr>
                <th>Archivo</th>
                <th>Predicción</th>
                <th>Confianza</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{item.filename}</td>
                  <td className={item.prediction === "fake" ? "fake" : "real"}>
                    {item.prediction.toUpperCase()}
                  </td>
                  <td>{(item.confidence * 100).toFixed(1)}%</td>
                  <td>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="back-btn" onClick={() => navigate("/upload")}>
            ← Volver al análisis
          </button>
        </div>
      </div>
    </div>
  );
}

export default History;
