import { useState, useEffect } from "react";
import { User, Mail } from "lucide-react";
import "./Formularios.css";

export default function FormularioUsuario({ onGuardar, usuarioParaEditar, onCancelar }) {
  const [formData, setFormData] = useState({
    nombre: "",
    email: ""
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (usuarioParaEditar) {
      setFormData({
        nombre: usuarioParaEditar.nombre || "",
        email: usuarioParaEditar.email || ""
      });
    } else {
      setFormData({ nombre: "", email: "" });
    }
  }, [usuarioParaEditar]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio";
    } else if (formData.nombre.length < 3) {
      newErrors.nombre = "El nombre debe tener al menos 3 caracteres";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const datos = { ...formData };
    if (usuarioParaEditar) {
      datos.id = usuarioParaEditar.id;
    }

    onGuardar(datos);
  };

  return (
    <div className="formulario-container">
      <form onSubmit={handleSubmit} className="formulario">
        <div className="form-group">
          <label htmlFor="nombre">
            <User size={20} />
            <span>Nombre</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: Juan Pérez"
            className={errors.nombre ? "error" : ""}
          />
          {errors.nombre && <span className="error-message">{errors.nombre}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">
            <Mail size={20} />
            <span>Email</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="usuario@ejemplo.com"
            className={errors.email ? "error" : ""}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-primary">
            {usuarioParaEditar ? "Actualizar" : "Guardar"}
          </button>
          {onCancelar && (
            <button type="button" onClick={onCancelar} className="btn-secondary">
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
