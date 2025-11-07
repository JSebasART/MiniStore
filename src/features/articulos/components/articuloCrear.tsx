// src/pages/Articulos/ArticuloCrear.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createArticulo} from '../../articulos/services/articulosService'; 
import type { ArticuloPayload } from '../../../types/articulo';

const ArticuloCrear: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ArticuloPayload>({
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'precio' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Llamada al servicio
    const { data, error } = await createArticulo(formData);

    if (error) {
      console.error('Error al crear artículo:', error);
      setError(`Error al guardar: ${error.message}.`);
      setLoading(false);
      return;
    }
    
    alert(`Artículo "${data?.nombre}" creado con éxito!`);
    navigate('/dashboard'); 
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '50px auto', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>➕ Crear Nuevo Artículo</h2>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <label>Nombre:</label>
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} disabled={loading} required/>

        <label>Descripción:</label>
        <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} disabled={loading} required rows={4}/>

        <label>Precio:</label>
        <input type="number" name="precio" value={formData.precio} onChange={handleChange} disabled={loading} required min="0" step="0.01"/>

        <label>URL Imagen:</label>
        <input type="url" name="imagen" value={formData.imagen} onChange={handleChange} disabled={loading}/>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button type="button" onClick={() => navigate('/dashboard')} disabled={loading} style={{ padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancelar
          </button>
          <button type="submit" disabled={loading} style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {loading ? 'Guardando...' : 'Crear Artículo'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ArticuloCrear;