import { useNavigate } from 'react-router-dom';
import { User, Mail, MapPin, Edit2, Trash2 } from 'lucide-react';
import './Cards.css';

export default function UsuarioCard({ usuario, onEliminar, onEditar }) {
  const navigate = useNavigate();

  const confirmarEliminar = () => {
    if (window.confirm(`¿Eliminar a ${usuario.nombre}?`)) {
      onEliminar();
    }
  };

  const irALugares = () => {
    navigate(`/lugares/${usuario.id}`, { state: { usuario } });
  };

  return (
    <div className="card usuario-card">
      <div className="card-header">
        <div className="card-avatar">
          <User size={32} />
        </div>
        <div className="card-info">
          <h3>{usuario.nombre}</h3>
          <p>
            <Mail size={16} />
            {usuario.email}
          </p>
        </div>
      </div>

      <div className="card-actions">
        <button onClick={irALugares} className="btn-action view">
          <MapPin size={18} />
          <span>Ver Lugares</span>
        </button>
        <button onClick={onEditar} className="btn-action edit">
          <Edit2 size={18} />
          <span>Editar</span>
        </button>
        <button onClick={confirmarEliminar} className="btn-action delete">
          <Trash2 size={18} />
          <span>Eliminar</span>
        </button>
      </div>
    </div>
  );
}
