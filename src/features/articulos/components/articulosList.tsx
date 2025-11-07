  // src/pages/Articulos/ArticulosList.tsx
  import React, { useEffect, useState } from 'react';
  import { useNavigate } from 'react-router-dom';
  import { useAuth } from '../../auth/hooks/useAuth'; 
  import { fetchAllArticulos } from '../../articulos/services/articulosService'; 
  import type { Articulo } from '../../../types/articulo';

  const ArticulosList: React.FC = () => {
    const { signOut } = useAuth(); 
    const navigate = useNavigate();
    const [articulos, setArticulos] = useState<Articulo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const loadArticulos = async () => {
        const { data, error } = await fetchAllArticulos(); 

        if (error) {
          console.error('Error al cargar artículos:', error);
          setError(`Error al cargar: ${error.message}. Verifica las políticas RLS.`);
        } else {
          setArticulos(data || []);
        }
        setLoading(false);
      };

      loadArticulos();
    }, []);

    const handleSignOut = async () => {
      await signOut();
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Cargando Artículos...</div>;
    if (error) return <div style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>{error}</div>;


    return (
      <div style={{ padding: '20px', maxWidth: '900px', margin: '50px auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2>📝 Dashboard de Artículos</h2>
          <div>
            <button 
              onClick={() => navigate('/crear')} 
              style={{marginRight: '10px', padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' ,width: "10vw",height:"5vh"}}
            >
              ➕ Crear Nuevo
            </button>
            <button 
              onClick={handleSignOut}
              style={{ padding: '10px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer',width: "10vw",height:"5vh"}}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        <p>Total de artículos: **{articulos.length}**</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {articulos.map((articulo) => (
            <div key={articulo.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '6px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              
              {/* 👈 NUEVA SECCIÓN DE IMAGEN */}
              {articulo.imagen && (
                  <img 
                      src={articulo.imagen} 
                      alt={articulo.nombre} 
                      style={{ 
                          width: '100%', 
                          height: '150px', 
                          objectFit: 'cover', 
                          marginBottom: '10px', 
                          borderRadius: '4px' 
                      }} 
                  />
              )}
              
              
              <h3>{articulo.nombre || `Artículo sin nombre #${articulo.id}`}</h3>
              
              <h3>{`detalle: ${articulo.detalles}` || `Artículo sin detalle `}</h3>

              <p><strong>Precio:</strong> ${articulo.precio.toFixed(2)}</p>
              
              <div style={{ marginTop: '10px' }}>
                <button onClick={() => navigate(`/detalle/${articulo.id}`)} style={{ marginRight: '5px', padding: '5px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Ver Detalle
                </button>
                <button onClick={() => navigate(`/editar/${articulo.id}`)} style={{ padding: '5px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Editar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  export default ArticulosList;