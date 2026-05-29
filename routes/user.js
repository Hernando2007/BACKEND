import {Router} from 'express';

//Importamos la logica del controlador
import {usuarios, crearUsuario, actualizarUsuario, eliminarUsuario} from '../controllers/user.js';

const userRouter = Router();

//Definimos las rutas para los usuarios
userRouter.get('/usuarios', usuarios);
userRouter.post('/crear', crearUsuario);
userRouter.put('/actualizar/:id', actualizarUsuario);
userRouter.delete('/eliminar/:id', eliminarUsuario);

export default userRouter;