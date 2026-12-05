# nodejs

Prácticas usando **Node.js** — Programación en la Nube (UAdeO).

API REST con Express, vistas EJS y variables de entorno con dotenv.

| Práctica | Ruta | Qué hace |
|---|---|---|
| I | `GET /api/metodos/estado` | Responde un JSON para comprobar que la API funciona |
| II | `GET /api/metodos` | Página de inicio renderizada con EJS (`views/index.ejs`) |
| II | `GET /api/metodos/productos` | Lista de productos en JSON |
| III | `GET /api/metodos/lista` | Catálogo de productos en una tabla (`views/productos.ejs`) |

## Ejecutar

```bash
npm install
cp .env.example .env   # PUERTO=3000
npm start              # o: npm run dev (nodemon)
```

Alumno: Eduardo Montes de Oca
