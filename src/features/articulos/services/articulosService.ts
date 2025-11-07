// src/services/articulosService.ts

import { supabase } from '../../../services/supabase';
import type { Articulo ,ArticuloPayload} from '../../../types/articulo';



export const fetchAllArticulos = async (): Promise<{ data: Articulo[] | null; error: any }> => {
  const { data, error } = await supabase
    .from('articulos')
    .select('id, nombre, descripcion, precio, imagen, creadopor, detalles')
    
  return { data: data as Articulo[], error };
};

export const fetchArticuloById = async (id: string): Promise<{ data: Articulo | null; error: any }> => {
  const { data, error } = await supabase
    .from('articulos')
    .select('*') // Selecciona todos los campos para el detalle
    .eq('id', id)
    .single(); // Espera un solo registro
  return { data: data as Articulo, error };
};

export const createArticulo = async (payload: ArticuloPayload): Promise<{ data: Articulo | null; error: any }> => {
  const { data, error } = await supabase
    .from('articulos')
    .insert([payload])
    .select()
    .single();

  return { data: data as Articulo, error };
};

/**
 * Actualiza un artículo existente por ID.
 */
export const updateArticulo = async (id: string, payload: Partial<ArticuloPayload>): Promise<{ data: Articulo | null; error: any }> => {
  const { data, error } = await supabase
    .from('articulos')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  return { data: data as Articulo, error };
};