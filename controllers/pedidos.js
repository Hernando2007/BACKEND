//Importamos los modelos del usuario
import {
    pedidomodel,
    crearPedido as crearPedidoModel,
    actualizarPedido as actualizarPedidoModel,
    eliminarPedido as eliminarPedidoModel
} from '../models/pedidos.js';

//Obtenemos todos los pedidos
export const pedidos = async (req, res) => {
    const {data, error} = await pedidomodel.obtenerTodos();
    if (error) {
        return res.status(500).json({error: "Error al obtener los pedidos"});
    }

    return res.status(200).json({data});
};

//Crear un nuevo pedido
export const crearPedido = async (req, res) => {
    const {id, nom_producto, det_producto, pre_producto, fe_producto, id_user} = req.body;

    //Validacion de los datos
    if (!id || !nom_producto || !det_producto || !pre_producto || !fe_producto || !id_user) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }

    //Llamamos la funcion modelo para crear el pedido
    const {data, error} = await crearPedidoModel(id, nom_producto, det_producto, pre_producto, fe_producto, id_user);
    if (error) {
    console.log(error);
    return res.status(500).json({
        mensaje: "Error al crear el pedido",
        error: error.message
    });
}
    
    return res.status(200).json({
        message: "Pedido creado correctamente",
        pedido: data[0]
    });
};

//Actualizar un pedido
export const actualizarPedido = async (req, res) => {
    const {id} = req.params;
    const {nom_producto, det_producto, pre_producto, fe_producto, id_user} = req.body;


//Validacion de los datos
    if (!id ||!nom_producto || !det_producto || !pre_producto || !fe_producto || !id_user) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }

try {
    const {data, error} = await actualizarPedidoModel(id, nom_producto, det_producto, fe_producto);
    if (error) {
        return res.status(500).json({error: "Error al actualizar el pedido"});
    }
    
    return res.status(200).json({
        message: "Pedido actualizado correctamente",
        pedido: data[0]
    });
} catch (error) {
    return res.status(500).json({mensaje: "Error del servidor", error: error.message});
}
};

//Eliminar un pedido
export const eliminarPedido = async (req, res) => {
    const {id} = req.params;
    try {
        const {data, error} = await eliminarPedidoModel(id);
        if (error) { 
            return res.status(500).json({mensaje: "Error al eliminar el pedido", error: error.message});
        }
        
        //Si el dato no tiene datos vacios
        if (!data || !data.length === 0) {
            return res.status(404).json({mensaje: "Pedido no encontrado"});
        }
        return res.status(200).json({
            mensaje: "Pedido eliminado correctamente",
            pedido: data[0]
        });

    } catch (error) {
        return res.status(500).json({mensaje: "Error del servidor", error: error.message});
    }
};