//Importamos la conexion a la base de datos
import { supabase } from '../db/db.js';

//Obtener todos las facturas
export const facturamodel = {
    obtenerTodos: async () => {
    const {data, error} = await supabase
    .from ('factura')
    .select('*');

    return {data, error};
    }
};

//Crear una nueva factura
export const crearFactura = async (id_factura, usuarios, descripcion, fecha, total, id_pedido) => {
    const {data, error} = await supabase
    .from ('factura')
    .insert([{ id_factura, usuarios, descripcion, fecha, total, id_pedido }])
    .select('*')
    .single();

    return {data, error};
};

//actualizar una factura
export const actualizarFactura = async (id_factura, usuarios, descripcion, fecha, total, id_pedido) => {
    const {data, error} = await supabase
    .from ('factura')
    .update({usuarios, descripcion, fecha, total, id_pedido})
    .eq('id_factura', id_factura)
    .select('*')
    .single();

    return {data, error};
};

//Eliminar una factura
export const eliminarFactura = async (id_factura) => {
    const {data, error} = await supabase
    .from ('factura')
    .delete()
    .eq('id_factura', id_factura)
    .select('*')
    .single();

    return {data, error};
};