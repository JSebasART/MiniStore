// src/pages/Articulos/ArticuloDetalle.tsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchArticuloById } from '../../articulos/services/articulosService';  // Para verificar si el usuario es el creador
import type { Articulo } from '../../../types/articulo';

const ArticuloDetalle: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [articulo, setArticulo] = useState<Articulo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('ID de artículo no proporcionado.');
      setLoading(false);
      return;
    }

    const loadArticulo = async () => {
      const { data, error } = await fetchArticuloById(id);

      if (error) {
        console.error('Error al cargar detalle:', error);
        setError(`Error al cargar el artículo: ${error.message}.`);
      } else if (!data) {
        setError('Artículo no encontrado.');
      }
      
      setArticulo(data);
      setLoading(false);
    };

    loadArticulo();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Cargando detalles...</div>;
  if (error) return <div style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>{error}</div>;
  if (!articulo) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Artículo no disponible.</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '50px auto', border: '1px solid #ddd', borderRadius: '8px' }}>
      <button onClick={() => navigate('/dashboard')} style={{ marginBottom: '20px', padding: '10px', cursor: 'pointer', background: '#f8f9fa', border: '1px solid #ccc' }}>
        ← Volver al Listado
      </button>

      <h2>🔍 Detalle: {articulo.nombre}</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <img 
          src={articulo.imagen || 'placeholder.png'} 
          alt={articulo.nombre} 
          style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '6px' }} 
        />
      </div>

      <div style={{ lineHeight: '1.6' }}>
        <p><strong>Precio:</strong> ${articulo.precio.toFixed(2)}</p>
        <p><strong>Descripción:</strong> {articulo.descripcion}</p>
        <p style={{ color: '#6c757d', fontSize: '0.9em' }}>
            <strong>Creado Por:</strong> {articulo.creadopor}
        </p>
      </div>
        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <button 
                onClick={() => navigate(`/editar/${articulo.id}`)}
                style={{ padding: '10px 15px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
                ✏️ Editar
            </button>
        </div>
    </div>
  );
};

export default ArticuloDetalle;