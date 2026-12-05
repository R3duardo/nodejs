import { Router } from "express";
const router = Router();

const productos = [
    { id: 1, nombre: "Laptop Lenovo", categoria: "Computadoras", precio: 12500, existencia: 10 },
    { id: 2, nombre: "Mouse Logitech", categoria: "Accesorios", precio: 350, existencia: 25 },
    { id: 3, nombre: "Teclado Gamer", categoria: "Accesorios", precio: 850, existencia: 15 },
    { id: 4, nombre: "Monitor Samsung 24", categoria: "Monitores", precio: 3200, existencia: 8 },
    { id: 5, nombre: "Disco SSD 1TB", categoria: "Almacenamiento", precio: 1450, existencia: 12 }
];

// Practica II: pagina de inicio con EJS
router.get('/', (req, res) => {
    res.render('index');
});

// Practica I: respuesta en JSON para comprobar que la API funciona
router.get('/estado', (req, res) => {
    res.json({
        mensaje: 'API funcionando correctamente',
        puerto: process.env.PUERTO || 3000,
        modulo: 'Usuarios'
    });
});

// Practica II: productos en formato JSON
router.get('/productos', (req, res) => {
    res.json(productos);
});

// Practica III: productos en una vista EJS
router.get('/lista', (req, res) => {
    res.render('productos', { titulo: "Catálogo de productos", productos: productos });
});

export default router;
