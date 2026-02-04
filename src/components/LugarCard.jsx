export default function LugarCard({ lugar, onEliminar, onEditar }) {
  const confirmarEliminar = () => {
    const confirmado = window.confirm(
      `¿Estás seguro de eliminar "${lugar.nombre_lugar}"?`,
    );
    if (confirmado) {
      onEliminar();
    }
  };

  return (
    <div style={styles.card}>
      {/* Imagen del lugar */}
      {lugar.imagen_path && (
        <img
          src={lugar.imagen_path}
          alt={lugar.nombre_lugar}
          style={styles.imagenLugar}
          onError={(e) => {
            console.error("Error al cargar imagen:", lugar.imagen_path);
            e.target.style.display = "none";
          }}
        />
      )}

      {/* Información */}
      <div style={styles.info}>
        <h3 style={styles.nombre}>{lugar.nombre_lugar}</h3>
        <p style={styles.descripcion}>{lugar.descripcion}</p>
      </div>

      {/* Botones */}
      <div style={styles.bottons}>
        <button onClick={onEditar} style={styles.btnEditar}>
          ✏️ Editar
        </button>
        <button onClick={confirmarEliminar} style={styles.btnEliminar}>
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: 15,
    marginTop: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    border: "1px solid #ddd",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
  imagenLugar: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
    objectFit: "cover",
  },
  info: {
    textAlign: "center",
    marginBottom: 10,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  descripcion: {
    fontSize: 14,
    color: "#666",
  },
  bottons: {
    display: "flex",
    gap: 10,
  },
  btnEditar: {
    backgroundColor: "#2196F3",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: 5,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
  },
  btnEliminar: {
    backgroundColor: "#f44336",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: 5,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
  },
};
