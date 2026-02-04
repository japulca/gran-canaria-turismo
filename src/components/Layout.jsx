import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Map, Users, MapPin, Home } from "lucide-react";
import "./Layout.css";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <MapPin className="logo-icon" size={32} />
            <h1 className="header-title">Gran Canaria Turismo</h1>
          </div>

          <nav className="nav">
            <Link
              to="/home"
              className={`nav-link ${isActive("/home") ? "active" : ""}`}
            >
              <Home size={20} />
              <span>Inicio</span>
            </Link>
            <Link
              to="/usuarios"
              className={`nav-link ${isActive("/usuarios") ? "active" : ""}`}
            >
              <Users size={20} />
              <span>Usuarios</span>
            </Link>
            <Link
              to="/todos-lugares"
              className={`nav-link ${isActive("/todos-lugares") ? "active" : ""}`}
            >
              <Map size={20} />
              <span>Todos los Lugares</span>
            </Link>
          </nav>

          <div className="header-right">
            <span className="user-name">👤 {user?.name || "Usuario"}</span>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={20} />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="footer">
        <p>© 2026 Gran Canaria Turismo - Proyecto DAD</p>
      </footer>
    </div>
  );
}
