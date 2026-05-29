import {Router} from 'express';

//Importamos la logica del controlador
import {facturas, crearFactura, actualizarFactura, eliminarFactura} from '../controllers/factura.js';

const facturaRouter = Router();

//Definimos las rutas para las facturas
facturaRouter.get('/factura', facturas);
facturaRouter.post('/crearFactura', crearFactura);
facturaRouter.put('/actualizarFactura/:id_factura', actualizarFactura);
facturaRouter.delete('/eliminarFactura/:id_factura', eliminarFactura);

export default facturaRouter;