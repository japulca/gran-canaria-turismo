import { useState, useEffect } from "react";
import ImagenLugar from "../components/ImagenLugar";

export default function FormularioLugar({
  onGuardar,
  lugarParaEditar,
  onCancelar,
}) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagenUri, setImagenUri] = useState(null);

  // Cargar datos cuando hay un lugar para editar
  useEffect(() => {
    console.log("📝 FormularioLugar - lugarParaEditar:", lugarParaEditar);

    if (lugarParaEditar) {
      setNombre(lugarParaEditar.nombre_lugar || "");
      setDescripcion(lugarParaEditar.descripcion || "");
      // 🔥 Asegurar que la imagen se carga correctamente
      setImagenUri(lugarParaEditar.imagen_path || null);
    } else {
      // Limpiar formulario completamente
      setNombre("");
      setDescripcion("");
      setImagenUri(null);
    }
  }, [lugarParaEditar]);

  const handleGuardar = (e) => {
    e.preventDefault();

    console.log("🔍 Validando formulario...");
    console.log("  - Nombre:", nombre);
    console.log("  - Descripción:", descripcion);
    console.log("  - Imagen:", imagenUri);
    console.log("  - Es File?:", imagenUri instanceof File);
    console.log("  - Es string?:", typeof imagenUri === "string");

    if (!nombre.trim()) {
      alert("❌ El nombre del lugar es obligatorio");
      return;
    }

    if (!descripcion.trim()) {
      alert("❌ La descripción es obligatoria");
      return;
    }

    // Validar imagen solo en creación (no en edición si ya existe)
    if (!lugarParaEditar && !imagenUri) {
      alert("❌ Debes seleccionar una imagen");
      return;
    }

    const datos = {
      nombre_lugar: nombre.trim(),
      descripcion: descripcion.trim(),
      imagen_path: imagenUri, // Puede ser File (nueva) o string (existente)
    };

    if (lugarParaEditar) {
      datos.id = lugarParaEditar.id;
    }

    console.log("💾 Enviando datos al guardar:", datos);
    onGuardar(datos);

    // Limpiar formulario después de guardar
    if (!lugarParaEditar) {
      setNombre("");
      setDescripcion("");
      setImagenUri(null);
    }
  };

  return (
    <form onSubmit={handleGuardar} style={styles.form}>
      <input
        type="text"
        placeholder="Nombre del lugar"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        style={styles.input}
        required
      />

      <textarea
        placeholder="Descripción del lugar turístico"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        style={styles.textarea}
        rows={4}
        required
      />

      <ImagenLugar
        imagenUri={imagenUri}
        setImagenUri={setImagenUri}
        key={lugarParaEditar?.id || "nuevo"} // 🔥 Force re-render cuando cambia el lugar
      />

      <div style={styles.buttons}>
        <button type="submit" style={styles.btnGuardar}>
          {lugarParaEditar ? "✅ Actualizar Lugar" : "💾 Guardar Lugar"}
        </button>
        {onCancelar && (
          <button type="button" onClick={onCancelar} style={styles.btnCancelar}>
            ❌ Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

const styles = {
  form: {
    marginTop: 20,
    marginBottom: 20,
    padding: 15,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    border: "2px solid #ddd",
  },
  input: {
    width: "100%",
    border: "1px solid #ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    fontSize: 16,
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    border: "1px solid #ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    fontSize: 16,
    fontFamily: "inherit",
    boxSizing: "border-box",
    resize: "vertical",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: 10,
    marginTop: 10,
  },
  btnGuardar: {
    backgroundColor: "#ae1c1c",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: 5,
    fontSize: 16,
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  btnCancelar: {
    backgroundColor: "#666",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: 5,
    fontSize: 16,
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
};
