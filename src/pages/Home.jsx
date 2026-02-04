import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUsuarios, getLugares } from '../api/supabase';
import { Users, MapPin, TrendingUp, Map } from 'lucide-react';
import './Home.css';

export default function Home() {
  const [stats, setStats] = useState({
    totalUsuarios: 0,
    totalLugares: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    try {
      const [usuarios, lugares] = await Promise.all([
        getUsuarios(),
        getLugares()
      ]);
      
      setStats({
        totalUsuarios: usuarios.length,
        totalLugares: lugares.length
      });
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando estadísticas...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Bienvenido a Gran Canaria Turismo</h1>
        <p>Gestiona usuarios y lugares turísticos de la isla</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card usuarios">
          <div className="stat-icon">
            <Users size={48} />
          </div>
          <div className="stat-content">
            <h3>Usuarios Registrados</h3>
            <p className="stat-number">{stats.totalUsuarios}</p>
            <Link to="/usuarios" className="stat-link">Ver todos →</Link>
          </div>
        </div>

        <div className="stat-card lugares">
          <div className="stat-icon">
            <MapPin size={48} />
          </div>
          <div className="stat-content">
            <h3>Lugares Turísticos</h3>
            <p className="stat-number">{stats.totalLugares}</p>
            <Link to="/todos-lugares" className="stat-link">Ver todos →</Link>
          </div>
        </div>

        <div className="stat-card promedio">
          <div className="stat-icon">
            <TrendingUp size={48} />
          </div>
          <div className="stat-content">
            <h3>Promedio por Usuario</h3>
            <p className="stat-number">
              {stats.totalUsuarios > 0 
                ? (stats.totalLugares / stats.totalUsuarios).toFixed(1) 
                : 0}
            </p>
            <span className="stat-subtitle">lugares/usuario</span>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2>Funcionalidades</h2>
        <div className="features-grid">
          <div className="feature-card">
            <Users size={32} />
            <h3>Gestión de Usuarios</h3>
            <p>Crea, edita y elimina usuarios del sistema</p>
          </div>
          
          <div className="feature-card">
            <MapPin size={32} />
            <h3>Lugares Turísticos</h3>
            <p>Administra los lugares de interés de Gran Canaria</p>
          </div>
          
          <div className="feature-card">
            <Map size={32} />
            <h3>Visualización</h3>
            <p>Explora lugares con imágenes y descripciones</p>
          </div>
        </div>
      </div>

      <div className="info-section">
        <div className="info-card">
          <h3>🌴 Sobre Gran Canaria</h3>
          <p>
            Gran Canaria es una isla española del archipiélago de Canarias, 
            situada en el océano Atlántico. Conocida como un "continente en miniatura" 
            por su diversidad de paisajes y climas.
          </p>
        </div>
      </div>
    </div>
  );
}
