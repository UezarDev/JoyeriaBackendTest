const { pool } = require('../database/config');

const prepararHATEOAS = (joyas) => {
    let stockTotal = 0;
    const results = joyas.map((j) => {
        stockTotal += j.stock;
        return {
            name: j.nombre,
            href: `/joyas/joya/${j.id}`, // As shown in the image payload examples
        };
    });

    const totalJoyas = joyas.length; // Actually the count of items in the page, or total in DB? The example payload shows `totalJoyas: 3` when limits=3. So it's the count of the results in this page.
    
    return {
        totalJoyas,
        stockTotal,
        results
    };
};

const getJoyas = async (req, res) => {
    try {
        const { limits = 10, page = 1, order_by = 'id_ASC' } = req.query;
        
        // Validación de order_by para evitar SQL Injection
        const [campo, direccion] = order_by.split('_');
        const validCampos = ['id', 'nombre', 'categoria', 'metal', 'precio', 'stock'];
        const validDireccion = ['ASC', 'DESC'];

        if (!validCampos.includes(campo) || !validDireccion.includes(direccion.toUpperCase())) {
            return res.status(400).send({ error: "Parámetro order_by inválido" });
        }

        const offset = Math.abs(page > 0 ? page - 1 : 0) * limits;
        const formattedQuery = `SELECT * FROM inventario ORDER BY ${campo} ${direccion.toUpperCase()} LIMIT $1 OFFSET $2`;

        const { rows: joyas } = await pool.query(formattedQuery, [limits, offset]);
        const HATEOAS = prepararHATEOAS(joyas);

        res.json(HATEOAS);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Error al obtener las joyas" });
    }
};

const getJoyasFiltros = async (req, res) => {
    try {
        const { precio_max, precio_min, categoria, metal } = req.query;

        let filtros = [];
        let values = [];

        const agregarFiltro = (campo, comparador, valor) => {
            values.push(valor);
            const { length } = filtros;
            filtros.push(`${campo} ${comparador} $${values.length}`);
        };

        if (precio_max) agregarFiltro('precio', '<=', precio_max);
        if (precio_min) agregarFiltro('precio', '>=', precio_min);
        if (categoria) agregarFiltro('categoria', '=', categoria);
        if (metal) agregarFiltro('metal', '=', metal);

        let consulta = "SELECT * FROM inventario";

        if (filtros.length > 0) {
            filtros = filtros.join(" AND ");
            consulta += ` WHERE ${filtros}`;
        }

        const { rows: joyas } = await pool.query(consulta, values);
        res.json(joyas);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Error al obtener las joyas filtradas" });
    }
};

module.exports = {
    getJoyas,
    getJoyasFiltros
};
