const { Pool } = require('pg');
require('dotenv').config();

const createDb = async () => {
  const poolPostgres = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    password: process.env.DB_PASSWORD,
    database: 'postgres',
    port: process.env.DB_PORT,
  });

  try {
    const res = await poolPostgres.query("SELECT 1 FROM pg_database WHERE datname='joyas'");
    if (res.rowCount === 0) {
      await poolPostgres.query('CREATE DATABASE joyas');
      console.log('Base de datos joyas creada.');
    } else {
        console.log('Base de datos joyas ya existe.');
    }
  } catch (error) {
    console.error('Error creating database:', error);
  } finally {
    await poolPostgres.end();
  }
};

const createTablesAndSeed = async () => {
  const poolJoyas = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
  });

  try {
    const setupQuery = `
      CREATE TABLE IF NOT EXISTS inventario (
          id SERIAL PRIMARY KEY,
          nombre VARCHAR(50),
          categoria VARCHAR(50),
          metal VARCHAR(50),
          precio INT,
          stock INT
      );

      DELETE FROM inventario;

      INSERT INTO inventario (nombre, categoria, metal, precio, stock) VALUES
      ('Collar Heart', 'collar', 'oro', 20000, 2),
      ('Collar History', 'collar', 'plata', 15000, 5),
      ('Aros Berry', 'aros', 'oro', 12000, 10),
      ('Aros Hook Blue', 'aros', 'oro', 25000, 4),
      ('Anillo Wish', 'aros', 'plata', 30000, 4),
      ('Anillo Cuarzo Greece', 'anillo', 'oro', 40000, 2);
    `;
    await poolJoyas.query(setupQuery);
    console.log('Tabla inventario creada y datos iniciales insertados.');
  } catch (error) {
    console.error('Error in table creation or seeding:', error);
  } finally {
    await poolJoyas.end();
  }
};

const init = async () => {
    await createDb();
    await createTablesAndSeed();
};

init();
