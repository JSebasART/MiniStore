// src/pages/Articulos/ArticuloEditar.tsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchArticuloById, updateArticulo } from '../../articulos/services/articulosService'; 
import type { ArticuloPayload } from '../../../types/articulo';
const ArticuloEditar: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<ArticuloPayload>({
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!id) {
      setError('ID de artículo no proporcionado.');
      setLoading(false);
      return;
    }

    const loadArticulo = async () => {
      const { data, error } = await fetchArticuloById(id);

      if (error || !data) {
        setError(error ? `Error al cargar: ${error.message}` : 'Artículo no encontrado.');
      } else {
        // Precargar el formulario con los datos existentes
        setFormData({
            nombre: data.nombre,
            descripcion: data.descripcion,
            precio: data.precio,
            imagen: data.imagen,
        });
      }
      setLoading(false);
    };

    loadArticulo();
  }, [id]);

  // --- Manejo de Cambios y Submit ---

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'precio' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    // Llamada al servicio de actualización
    const { data, error } = await updateArticulo(id!, formData); 
    // Nota: El 'id!' afirma que el ID existe, ya que el useEffect lo verificó.

    if (error) {
      console.error('Error al actualizar artículo:', error);
      setError(`Error al guardar: ${error.message}.`);
      setSaving(false);
      return;
    }
    
    alert(`Artículo "${data?.nombre}" actualizado con éxito.`);
    navigate('/dashboard'); 
  };
  
  // --- Renderizado Condicional ---

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Cargando datos para edición...</div>;
  if (error) return <div style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>{error}</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '50px auto', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>✏️ Editar Artículo #{id}</h2>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <label>Nombre:</label>
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} disabled={saving} required/>

        <label>Descripción:</label>
        <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} disabled={saving} required rows={4}/>

        <label>Precio:</label>
        <input type="number" name="precio" value={formData.precio} onChange={handleChange} disabled={saving} required min="0" step="0.01"/>

        <label>URL Imagen:</label>
        <input type="url" name="imagen" value={formData.imagen} onChange={handleChange} disabled={saving}/>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button 
            type="button" 
            onClick={() => navigate('/dashboard')}
            disabled={saving}
            style={{ padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            disabled={saving}
            style={{ padding: '10px 15px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            {saving ? 'Actualizando...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ArticuloEditar;