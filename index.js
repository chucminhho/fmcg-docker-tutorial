const express = require('express');
const { Pool } = require('pg'); // Import the pg library

const app = express();
const PORT = 3000;

// --- Database Connection Setup ---
// The Pool manages multiple client connections.
// Docker Compose will provide these environment variables to our container.
const pool = new Pool({
  user: process.env.POSTGRES_USER,
  host: process.env.POSTGRES_HOST, 
  database: process.env.POSTGRES_DB,
  password: process.env.POSTGRES_PASSWORD,
  port: 5432,
});

// A simple function to create a table and insert some data if it doesn't exist.
const initializeDatabase = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      );
    `);
    const res = await pool.query('SELECT * FROM products');
    if (res.rowCount === 0) {
      await pool.query("INSERT INTO products (name) VALUES ('Shampoo'), ('Soap'), ('Diapers');");
      console.log('Database initialized with sample data.');
    }
  } catch (err) {
    console.error('Error initializing database', err.stack);
  }
};


app.get('/', (req, res) => {
  res.send('Hello from our FMCG Dockerized App! Now with a database connection. v2.0');
});

// New endpoint to get data from the database
app.get('/products', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM products ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error connecting to the database');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  initializeDatabase();
});