const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { logger } = require('./middlewares/logger');
const { getJoyas, getJoyasFiltros } = require('./controllers/joyasController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(logger);

// Endpoints
app.get('/joyas', getJoyas);
app.get('/joyas/filtros', getJoyasFiltros);

// Middleware para manejar peticiones a rutas inexistentes
app.use((req, res) => {
    res.status(404).send('Ruta no encontrada');
});

// Middleware global de manejo de errores
app.use((err, req, res, next) => {
    console.error('Error global:', err);
    res.status(500).send('Error interno del servidor');
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
