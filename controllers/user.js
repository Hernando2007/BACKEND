
//Importamos los modelos del usuario
import {usermodel, crearUser, actualizarUser, eliminarUser} from '../models/user.js';

//Obtenemos todos los usuarios
export const usuarios = async (req, res) => {
    const {data, error} = await usermodel.obtenerTodos();
    if (error) {
        return res.status(500).json({error: "Error al obtener los usuarios"});
    }

    return res.status(200).json({data});
};

//Craer un nuevo usuario
export const crearUsuario = async (req, res) => {
    const {nombre, email, rol} = req.body;

    //Validacion de los datos
    if (!nombre || !email || !rol) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }

    //Llamamos la funcion modelo para crear el usuario
    const {data, error} = await crearUser(nombre, email, rol);
    if (error) {
        return res.status(500).json({error: "Error al crear el usuario"});
    }
    
    return res.status(200).json({
        message: "Usuario creado correctamente",
        usuario: data[0]
    });
};

//Actualizar un usuario
export const actualizarUsuario = async (req, res) => {
    const {id} = req.params;
    const {nombre, email, rol} = req.body;


//Validacion de los datos
    if (!nombre || !email || !rol) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }

try {
    const {data, error} = await actualizarUser(id, nombre, email, rol);
    if (error) {
        return res.status(500).json({error: "Error al actualizar el usuario"});
    }
    
    return res.status(200).json({
        message: "Usuario actualizado correctamente",
        usuario: data[0]
    });
} catch (error) {
    return res.status(500).json({mensaje: "Error del servidor", error: error.message});
}
};

//Eliminar un usuario
export const eliminarUsuario = async (req, res) => {
    const {id} = req.params;
    try {
        const {data, error} = await eliminarUser(id);
        if (error) {
            return res.status(500).json({mensaje: "Error al eliminar el usuario", error: error.message});
        }
        
        //Si el dato no tiene datos vacios
        if (!data || !data.length === 0) {
            return res.status(404).json({mensaje: "Usuario no encontrado"});
        }
        return res.status(200).json({
            mensaje: "Usuario eliminado correctamente",
            usuario: data[0]
        });

    } catch (error) {
        return res.status(500).json({mensaje: "Error del servidor", error: error.message});
    }
};