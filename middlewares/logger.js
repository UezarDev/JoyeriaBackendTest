const logger = (req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] Consulta recibida: ${req.method} a la ruta ${req.url}`);
    next();
};

module.exports = { logger };
