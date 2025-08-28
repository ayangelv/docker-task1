import express from 'express';
import mysql from 'mysql2/promise';

const app = express();

const port = process.env.PORT || 3000;

const dbConfig = {
  host: process.env.DB_HOST || 'mysql',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'app',
  password: process.env.DB_PASSWORD || 'app_password',
  database: process.env.DB_NAME || 'app_db',
};

app.get('/healthz', (_req, res) => {
  res.status(200).send('ok');
});

app.get('/', async (_req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.query('SELECT 1 + 1 AS result');
    await connection.end();
    res.json({ message: 'Hello from Node + MySQL!', db: rows });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

