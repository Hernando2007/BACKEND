//Importamos los modelos de la factura
import {
    facturamodel,
    crearFactura as crearFacturaModel,
    actualizarFactura as actualizarFacturaModel,
    eliminarFactura as eliminarFacturaModel
} from '../models/factura.js';

//Obtenemos todas las facturas
export const facturas = async (req, res) => {
    const {data, error} = await facturamodel.obtenerTodos();
    if (error) {
        return res.status(500).json({error: "Error al obtener las facturas"});
    }

    return res.status(200).json({data});
};

//Crear una nueva factura
export const crearFactura = async (req, res) => {
    const {id_factura, usuarios, descripcion, fecha, total, id_pedido} = req.body;

    //Validacion de los datos
    if (!id_factura || !usuarios || !descripcion || !fecha || !total || !id_pedido) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }

    //Llamamos la funcion modelo para crear la factura
    const {data, error} = await crearFacturaModel(id_factura, usuarios, descripcion, fecha, total, id_pedido);
    if (error) {
    console.log(error);
    return res.status(500).json({
        mensaje: "Error al crear la factura",
        error: error.message
    });
}
    
    return res.status(200).json({
        message: "Factura creada correctamente",
        factura: data[0]
    });
};

//Actualizar una factura
export const actualizarFactura = async (req, res) => {
    const {id_factura} = req.params;
    const {usuarios, descripcion, fecha, total, id_pedido} = req.body;


//Validacion de los datos
    if (!id_factura || !usuarios || !descripcion || !fecha || !total || !id_pedido) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }

try {
    const {data, error} = await actualizarFacturaModel(id_factura, usuarios, descripcion, fecha, total, id_pedido);
    if (error) {
        return res.status(500).json({error: "Error al actualizar la factura"});
    }
    
    return res.status(200).json({
        message: "Factura actualizada correctamente",
        factura: data[0]
    });
} catch (error) {
    return res.status(500).json({mensaje: "Error del servidor", error: error.message});
}
};

//Eliminar una factura
export const eliminarFactura = async (req, res) => {
    const {id_factura} = req.params;
    try {
        const {data, error} = await eliminarFacturaModel(id_factura);
        if (error) {
            return res.status(500).json({mensaje: "Error al eliminar la factura", error: error.message});
        }
        
        //Si el dato no tiene datos vacios
        if (!data || !data.length === 0) {
            return res.status(404).json({mensaje: "Factura no encontrada"});
        }
        return res.status(200).json({
            mensaje: "Factura eliminada correctamente",
            factura: data[0]
        });

    } catch (error) {
        return res.status(500).json({mensaje: "Error del servidor", error: error.message});
    }
};