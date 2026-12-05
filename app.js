import express from "express";
import dotenv from 'dotenv';

import misRutas from "./routes/metodos.js";

// Cargar variables de entorno
dotenv.config();

// crea la aplicacion
const app = express();

// Configurar EJS
app.set('view engine', 'ejs');

// Obtener el puerto del archivo .env
const PUERTO = process.env.PUERTO || 3000;

app.use('/api/metodos', misRutas);

// La raiz del servidor manda a la pagina de inicio de la API
app.get('/', (req, res) => {
    res.redirect('/api/metodos');
});

app.listen(PUERTO, () => {
    console.log("Se Inicio el puerto " + PUERTO);
});
