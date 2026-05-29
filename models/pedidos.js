//Importamos la conexion a la base de datos
import { supabase } from '../db/db.js';

//Obtener todos los pedidos
export const pedidomodel = {
    obtenerTodos: async () => {
    const {data, error} = await supabase
    .from ('pedidos')
    .select('*');

    return {data, error};
    }
};

//Crear un nuevo pedido
export const crearPedido = async (id, nom_producto, det_producto, pre_producto, fe_producto, id_user) => {
    const {data, error} = await supabase
    .from ('pedidos')
    .insert([{ id, nom_producto, det_producto, pre_producto, fe_producto, id_user }])
    .select('*')
    .single();

    return {data, error};
};

//actualizar un pedido
export const actualizarPedido = async (id, nom_producto, det_producto, fe_producto) => {
    const {data, error} = await supabase
    .from ('pedidos')
    .update({nom_producto, det_producto, fe_producto})
    .eq('id', id)
    .select('*')
    .single();

    return {data, error};
};

//Eliminar un pedido
export const eliminarPedido = async (id) => {
    const {data, error} = await supabase
    .from ('pedidos')
    .delete()
    .eq('id', id)
    .select('*')
    .single();

    return {data, error};
};