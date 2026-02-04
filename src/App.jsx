import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import UsuariosScreen from "./pages/UsuariosScreen";
import LugaresScreen from "./pages/LugaresScreen";
import TodosLugaresScreen from "./pages/TodosLugaresScreen";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas protegidas */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Layout>
                  <Home />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/usuarios"
            element={
              <ProtectedRoute>
                <Layout>
                  <UsuariosScreen />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/lugares/:usuarioId"
            element={
              <ProtectedRoute>
                <Layout>
                  <LugaresScreen />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/todos-lugares"
            element={
              <ProtectedRoute>
                <Layout>
                  <TodosLugaresScreen />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Redirección por defecto */}
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
