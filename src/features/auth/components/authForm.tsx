// src/features/auth/domain/components/AuthForm.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './auth.css'; 

const AuthForm: React.FC = () => {
  const { 
    signInWithGoogle, 
    user, 
    loading: authLoading, // Carga global del listener de Auth
    error: authError      // Error global del listener de Auth
  } = useAuth(); 
  
  const navigate = useNavigate(); 
  const [localMessage, setLocalMessage] = useState('');
  const [formLoading, setFormLoading] = useState(false); // Carga específica de envío de formulario

  // Carga total (cuando se envía el formulario o cuando Supabase está verificando)
  const loading = authLoading || formLoading;

  // --- 3. Efecto de Redirección (Si el usuario ya está autenticado) ---
  useEffect(() => {
    // Si hay un usuario y no estamos en la fase de carga inicial, redirigir
    if (user && !authLoading) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, authLoading, navigate]);
  
  // --- 4. Manejo del Login con Google ---
  const handleGoogleLogin = async () => {
    setFormLoading(true);
    setLocalMessage('Redirigiendo a Google...');
    
    // Iniciar el proceso de redirección de OAuth
    await signInWithGoogle();
    
    // Nota: El control es devuelto por el servidor de Google/Supabase, 
    // y el useEffect manejará la redirección final.
    setFormLoading(false); 
  };

  // --- 5. Renderizado Condicional ---

  // Si el usuario ya está presente o estamos en plena verificación, muestra un mensaje de carga/redirección.
  if (user || loading) {
    return (
        <div className="centered-container">
            <div>Cargando sesión o redirigiendo al dashboard...</div>
        </div>
    );
  }
  
  return (
    // Contenedor principal para centrar el formulario en la página
    <div className="centered-container">
        {/* Contenedor blanco con sombra para el formulario */}
        <div className="auth-form-container">
            <h2>Acceso Requerido</h2>
            
            {/* Mensajes de error */}
            {authError && (
                <p className="auth-message error">
                    Error de Autenticación: {authError}
                </p>
            )}
            {localMessage && (
                <p className="auth-message info">
                    {localMessage}
                </p>
            )}
            
            <button 
                type="button" 
                onClick={handleGoogleLogin} 
                disabled={loading}
                className="btn-google"
            >
                {loading ? 'Cargando...' : 'Iniciar Sesión con Google'}
            </button>
        </div>
    </div>
  );
};

export default AuthForm;