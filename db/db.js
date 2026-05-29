import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

//Crear la conexion de la base de datos
const supabaseURL = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

//Verificar que las variables de entorno se hayan cargado correctamente
if (!supabaseURL || !supabaseKey) {
    console.error("✖️ Error: Las variables de entorno SUPABASE_URL y SUPABASE_KEY no se han cargado correctamente");
    process.exit(1);
}

//Conexion a la base de datos de supabase
export const supabase = createClient(supabaseURL, supabaseKey);

export const conectaDB=()=>{
    console.log("✔️ Conexión a la base de datos de supabase establecida correctamente");
}