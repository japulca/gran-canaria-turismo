import { useState, useEffect } from "react";

export default function ImagenLugar({ imagenUri, setImagenUri }) {
  const [previsualizacion, setPrevisualizacion] = useState(null);

  // Actualizar previsualización cuando cambie imagenUri desde fuera
  useEffect(() => {
    console.log("🖼️ ImagenLugar - imagenUri actualizado:", imagenUri);

    if (imagenUri) {
      // Si es un File (nuevo), crear URL temporal
      if (imagenUri instanceof File) {
        const urlLocal = URL.createObjectURL(imagenUri);
        setPrevisualizacion(urlLocal);

        // Cleanup: liberar URL temporal cuando cambie
        return () => {
          URL.revokeObjectURL(urlLocal);
        };
      }
      // Si es una URL (de BD), usarla directamente
      else if (typeof imagenUri === "string") {
        setPrevisualizacion(imagenUri);
      }
    } else {
      setPrevisualizacion(null);
    }
  }, [imagenUri]); // ✅ Solo depende de imagenUri

  // Manejar selección de archivo
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    // Validar que sea imagen
    if (!file.type.startsWith("image/")) {
      alert("❌ Por favor selecciona una imagen válida");
      return;
    }

    // Validar tamaño (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("❌ La imagen es muy grande. Máximo 5MB");
      return;
    }

    console.log("📸 Archivo seleccionado:", file.name, file.size, "bytes");

    // Pasar el archivo al componente padre
    setImagenUri(file);
  };

  // Eliminar imagen
  const handleEliminar = () => {
    console.log("🗑️ Eliminando imagen");
    setImagenUri(null);
    setPrevisualizacion(null);
  };

  return (
    <div style={styles.container}>
      {/* Previsualización de la imagen */}
      {previsualizacion ? (
        <div style={styles.imageContainer}>
          <img src={previsualizacion} alt="Preview" style={styles.imagen} />
          <button
            type="button"
            onClick={handleEliminar}
            style={styles.btnEliminar}
            title="Quitar imagen"
          >
            ✕
          </button>
        </div>
      ) : (
        <div style={styles.sinImagen}>
          <p style={styles.textoSinImagen}>📷 Sin imagen</p>
          <p style={styles.textoAyuda}>Selecciona una imagen para el lugar</p>
        </div>
      )}

      {/* Input de archivo */}
      <label htmlFor="file-input" style={styles.btnSeleccionar}>
        📷 Seleccionar Imagen
      </label>
      <input
        id="file-input"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
}

const styles = {
  container: {
    marginTop: 10,
    marginBottom: 10,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 10,
  },
  imageContainer: {
    position: "relative",
  },
  imagen: {
    width: 200,
    height: 150,
    objectFit: "cover",
    borderRadius: 10,
    border: "2px solid #ddd",
  },
  sinImagen: {
    width: 200,
    height: 150,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    border: "2px dashed #999",
    gap: 5,
  },
  textoSinImagen: {
    color: "#999",
    fontSize: 16,
    margin: 0,
  },
  textoAyuda: {
    color: "#bbb",
    fontSize: 12,
    margin: 0,
  },
  btnSeleccionar: {
    backgroundColor: "#2c4b6b",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: 600,
    border: "none",
    display: "inline-block",
    transition: "all 0.3s ease",
  },
  btnEliminar: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "rgba(255, 0, 0, 0.9)",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: 30,
    height: 30,
    cursor: "pointer",
    fontSize: 18,
    fontWeight: "bold",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};
