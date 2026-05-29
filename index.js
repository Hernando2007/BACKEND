//Importar toda la funcionalidad de express
import express from "express";
import dotenv from "dotenv";
import {conectaDB, supabase} from "./db/db.js";
import userRoutes from "./routes/user.js";
import pedidoRoutes from "./routes/pedidos.js";
import facturaRoutes from "./routes/factura.js";

dotenv.config();

conectaDB();

//Crear la aplicacion de express
const app = express();

//Leer el Json de las peticiones
app.use(express.json());

//Crear la primera ruta
app.get("/", (req, res) => {
    res.json({
        Mensaje: "Bienvenido a mi clase de express",
        estado: "En linea",
        version: "1.0.0"
    });
});

app.use("/usuarios", userRoutes);
app.use("/pedidos", pedidoRoutes);
app.use("/facturas", facturaRoutes);

//Definir el puerto
const PORT = 3000;

//Poner a escuchar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});