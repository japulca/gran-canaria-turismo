import { useState, useEffect, useCallback } from "react";
import { getLugares } from "../api/supabase";
import { Map, Search } from "lucide-react";
import "./TodosLugares.css";

export default function TodosLugaresScreen() {
  const [lugares, setLugares] = useState([]);
  const [lugaresFiltrados, setLugaresFiltrados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  // ✅ Usar useCallback para evitar warnings
  const cargarLugares = useCallback(async () => {
    setLoading(true);
    const data = await getLugares();
    setLugares(data);
    setLugaresFiltrados(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    cargarLugares();
  }, [cargarLugares]);

  // ✅ Usar useCallback para filtrarLugares
  const filtrarLugares = useCallback(() => {
    if (!busqueda.trim()) {
      setLugaresFiltrados(lugares);
      return;
    }

    const termino = busqueda.toLowerCase();
    const filtrados = lugares.filter(
      (lugar) =>
        lugar.nombre_lugar.toLowerCase().includes(termino) ||
        lugar.descripcion.toLowerCase().includes(termino),
    );
    setLugaresFiltrados(filtrados);
  }, [busqueda, lugares]);

  useEffect(() => {
    filtrarLugares();
  }, [filtrarLugares]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando lugares...</p>
      </div>
    );
  }

  return (
    <div className="todos-lugares-container">
      <div className="page-header">
        <div className="page-title">
          <Map size={32} />
          <div>
            <h1>Todos los Lugares Turísticos</h1>
            <p className="subtitle">
              {lugares.length}{" "}
              {lugares.length === 1
                ? "lugar registrado"
                : "lugares registrados"}
            </p>
          </div>
        </div>
      </div>

      <div className="search-container">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Buscar por nombre o descripción..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="search-input"
        />
      </div>

      {lugaresFiltrados.length === 0 ? (
        <div className="empty-state">
          <Map size={64} />
          <h3>
            {busqueda
              ? "No se encontraron lugares con ese criterio"
              : "No hay lugares registrados"}
          </h3>
          <p>
            {busqueda
              ? "Intenta con otros términos de búsqueda"
              : "Los usuarios pueden crear lugares turísticos"}
          </p>
        </div>
      ) : (
        <>
          <div className="results-info">
            Mostrando {lugaresFiltrados.length} de {lugares.length} lugares
          </div>
          <div className="cards-grid">
            {lugaresFiltrados.map((lugar) => (
              <div key={lugar.id} className="lugar-card-readonly">
                {lugar.imagen_path && (
                  <img
                    src={lugar.imagen_path}
                    alt={lugar.nombre_lugar}
                    className="lugar-imagen"
                    onError={(e) => {
                      console.error(
                        "Error al cargar imagen:",
                        lugar.imagen_path,
                      );
                      e.target.style.display = "none";
                    }}
                  />
                )}
                <div className="lugar-info">
                  <h3>{lugar.nombre_lugar}</h3>
                  <p>{lugar.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
