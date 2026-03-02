const { pool } = require('./database/config');
async function test() {
    try {
        const res = await pool.query('SELECT * FROM inventario');
        console.log(res.rows);
    } catch (e) {
        console.error('DB ERROR:', e);
    } finally {
        pool.end();
    }
}
test();
