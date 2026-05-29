import {Router} from 'express';

//Importamos la logica del controlador
import {pedidos, crearPedido, actualizarPedido, eliminarPedido} from '../controllers/pedidos.js';

const pedidoRouter = Router();

//Definimos las rutas para los pedidos
pedidoRouter.get('/pedido', pedidos);
pedidoRouter.post('/crearPedido', crearPedido);
pedidoRouter.put('/actualizarPedido/:id', actualizarPedido);
pedidoRouter.delete('/eliminarPedido/:id', eliminarPedido);

export default pedidoRouter;