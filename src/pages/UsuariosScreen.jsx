import { useState, useEffect } from "react";
import {
  getUsuarios,
  crearUsuario,
  eliminarUsuario,
  actualizarUsuario,
} from "../api/supabase";
import FormularioUsuario from "../components/FormularioUsuario";
import UsuarioCard from "../components/UsuarioCard";
import { UserPlus, Users as UsersIcon } from "lucide-react";
import "./Usuarios.css";

export default function UsuariosScreen() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    setLoading(true);
    const data = await getUsuarios();
    setUsuarios(data);
    setLoading(false);
  };

  const handleCrear = async (datos) => {
    try {
      await crearUsuario(datos);
      setMostrarForm(false);
      cargarUsuarios();
    } catch (error) {
      console.error("Error al crear usuario:", error);
      alert("Error al crear el usuario");
    }
  };

  const handleEliminar = async (id) => {
    try {
      await eliminarUsuario(id);
      cargarUsuarios();
    } catch (error) {
      console.error("Error al eliminar usuario:", error);
      alert("Error al eliminar el usuario");
    }
  };

  const handleEditar = (usuario) => {
    setUsuarioEditando(usuario);
    setMostrarForm(true);
  };

  const handleActualizar = async (datos) => {
    try {
      await actualizarUsuario(datos.id, {
        nombre: datos.nombre,
        email: datos.email,
      });
      setMostrarForm(false);
      setUsuarioEditando(null);
      cargarUsuarios();
    } catch (error) {
      console.error("Error al actualizar usuario:", error);
      alert("Error al actualizar el usuario");
    }
  };

  const handleCancelar = () => {
    setMostrarForm(false);
    setUsuarioEditando(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando usuarios...</p>
      </div>
    );
  }

  return (
    <div className="usuarios-container">
      <div className="page-header">
        <div className="page-title">
          <UsersIcon size={32} />
          <h1>Gestión de Usuarios</h1>
        </div>
        <button
          className="btn-crear"
          onClick={() => {
            setMostrarForm(!mostrarForm);
            if (mostrarForm) setUsuarioEditando(null);
          }}
        >
          <UserPlus size={20} />
          <span>{mostrarForm ? "Cancelar" : "Crear Usuario"}</span>
        </button>
      </div>

      {mostrarForm && (
        <FormularioUsuario
          usuarioParaEditar={usuarioEditando}
          onGuardar={usuarioEditando ? handleActualizar : handleCrear}
          onCancelar={handleCancelar}
        />
      )}

      {usuarios.length === 0 ? (
        <div className="empty-state">
          <UsersIcon size={64} />
          <h3>No hay usuarios registrados</h3>
          <p>Crea el primer usuario para comenzar</p>
        </div>
      ) : (
        <div className="cards-grid">
          {usuarios.map((usuario) => (
            <UsuarioCard
              key={usuario.id}
              usuario={usuario}
              onEliminar={() => handleEliminar(usuario.id)}
              onEditar={() => handleEditar(usuario)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
