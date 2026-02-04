import { useState, useEffect, useCallback } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  getLugaresByUsuario,
  crearLugar,
  eliminarLugar,
  actualizarLugar,
} from "../api/supabase";
import LugarCard from "../components/LugarCard";
import FormularioLugar from "../components/FormularioLugar";
import { ArrowLeft } from "lucide-react";

export default function LugaresScreen() {
  const [lugares, setLugares] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [lugarEditando, setLugarEditando] = useState(null);

  const { usuarioId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const usuario = location.state?.usuario;

  // ✅ Usar useCallback para evitar warnings de dependencias
  const cargarLugares = useCallback(async () => {
    setLoading(true);
    const data = await getLugaresByUsuario(usuarioId);
    console.log("📋 Lugares cargados:", data);
    setLugares(data);
    setLoading(false);
  }, [usuarioId]);

  useEffect(() => {
    if (!usuario || !usuarioId) {
      navigate("/usuarios");
      return;
    }
    cargarLugares();
  }, [usuario, usuarioId, navigate, cargarLugares]);

  const handleCrear = async (datos) => {
    try {
      console.log("➕ Creando lugar:", datos);

      const nuevoLugar = await crearLugar({
        nombre_lugar: datos.nombre_lugar,
        descripcion: datos.descripcion,
        usuario_id: usuarioId,
        imagen_path: datos.imagen_path,
      });

      console.log("✅ Lugar creado:", nuevoLugar);

      // Recargar lugares desde la BD para tener datos actualizados
      await cargarLugares();

      setMostrarForm(false);
      setLugarEditando(null);

      alert("✅ Lugar creado correctamente");
    } catch (error) {
      console.error("❌ Error al crear lugar:", error);
      alert("❌ Error: No se pudo crear el lugar - " + error.message);
    }
  };

  const handleEliminar = async (id) => {
    try {
      console.log("🗑️ Eliminando lugar ID:", id);

      await eliminarLugar(id);

      console.log("✅ Lugar eliminado del servidor");

      // Recargar lugares desde la BD
      await cargarLugares();

      alert("✅ Lugar eliminado correctamente");
    } catch (error) {
      console.error("❌ Error al eliminar:", error);
      alert("❌ Error: No se pudo eliminar el lugar - " + error.message);
    }
  };

  const handleEditar = (lugar) => {
    console.log("✏️ Editando lugar:", lugar);
    setLugarEditando(lugar);
    setMostrarForm(true);
  };

  const handleActualizar = async (datos) => {
    try {
      console.log("🔄 Actualizando lugar ID:", datos.id);
      console.log("📝 Con datos:", datos);

      const resultado = await actualizarLugar(datos.id, {
        nombre_lugar: datos.nombre_lugar,
        descripcion: datos.descripcion,
        imagen_path: datos.imagen_path,
      });

      console.log("✅ Lugar actualizado en servidor:", resultado);

      // 🔥 CLAVE: Recargar lugares desde la BD para obtener la imagen actualizada
      await cargarLugares();

      // Cerrar formulario
      setMostrarForm(false);
      setLugarEditando(null);

      alert("✅ Lugar actualizado correctamente");
    } catch (error) {
      console.error("❌ Error al actualizar:", error);
      alert("❌ Error: No se pudo actualizar el lugar - " + error.message);
    }
  };

  const handleCancelar = () => {
    console.log("❌ Cancelando formulario");
    setMostrarForm(false);
    setLugarEditando(null);
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        <p>Cargando lugares...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.btnVolver} onClick={() => navigate("/usuarios")}>
          <ArrowLeft size={20} />
          <span>Volver</span>
        </button>
        <h2 style={styles.titulo}>Lugares de {usuario?.nombre || "Usuario"}</h2>
      </div>

      <button
        style={styles.btnCrear}
        onClick={() => {
          if (mostrarForm) {
            handleCancelar();
          } else {
            setLugarEditando(null); // Limpiar edición
            setMostrarForm(true);
          }
        }}
      >
        {mostrarForm ? "❌ Cancelar" : "➕ Crear Lugar"}
      </button>

      {mostrarForm && (
        <FormularioLugar
          lugarParaEditar={lugarEditando}
          onGuardar={lugarEditando ? handleActualizar : handleCrear}
          onCancelar={handleCancelar}
        />
      )}

      <div style={styles.lista}>
        {lugares.length === 0 ? (
          <p style={styles.sinDatos}>No hay lugares registrados</p>
        ) : (
          lugares.map((lugar) => (
            <LugarCard
              key={lugar.id}
              lugar={lugar}
              onEliminar={() => handleEliminar(lugar.id)}
              onEditar={() => handleEditar(lugar)}
            />
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    backgroundColor: "#fff",
    minHeight: "100vh",
  },
  loading: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
  },
  spinner: {
    border: "4px solid #f3f3f3",
    borderTop: "4px solid #3498db",
    borderRadius: "50%",
    width: 40,
    height: 40,
    animation: "spin 1s linear infinite",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },
  btnVolver: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    backgroundColor: "transparent",
    color: "#2c4b6b",
    border: "2px solid #2c4b6b",
    padding: "8px 16px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    margin: 0,
  },
  btnCrear: {
    backgroundColor: "#ae1c1c",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: 5,
    fontSize: 16,
    cursor: "pointer",
    fontWeight: "600",
    marginBottom: 20,
  },
  lista: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },
  sinDatos: {
    textAlign: "center",
    color: "#999",
    fontSize: 16,
    marginTop: 40,
  },
};

// CSS para la animación del spinner
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);
