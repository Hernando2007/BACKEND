//Importamos la conexion a la base de datos
import { supabase } from '../db/db.js';

//Obtener todos los usuarios
export const usermodel = {
    obtenerTodos: async () => {
    const {data, error} = await supabase
    .from ('usuarios')
    .select('*');

    return {data, error};
    }
};

//Crear un nuevo usuario
export const crearUser = async (nombre, email, rol) => {
    const {data, error} = await supabase
    .from ('usuarios')
    .insert([{ nombre, email, rol }])
    .select('*')
    .single();

    return {data, error};
};

//actualizar un usuario
export const actualizarUser = async (id, nombre, email, rol) => {
    const {data, error} = await supabase
    .from ('usuarios')
    .update({nombre, email, rol})
    .eq('id', id)
    .select('*')
    .single();

    return {data, error};
};

//Eliminar un usuario
export const eliminarUser = async (id) => {
    const {data, error} = await supabase
    .from ('usuarios')
    .delete()
    .eq('id', id)
    .select('*')
    .single();

    return {data, error};
};
