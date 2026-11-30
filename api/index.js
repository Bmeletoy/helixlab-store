const express = require('express');

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
});

const app = express();

app.get('/api/v1/products', async (req, res) =>{
    try{
        const [rows] = await pool.query('SELECT * FROM products');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({error: 'Could not load products. Try again later'});
    }
});



app.listen(4000, () => {
    console.log('Product API running on port 4000');
});