// USED BY USER_PROFILE.JS

// set up
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const router = express.Router();

// other files
const authJwt = require('../utils/jwt_auth.js'); // use for pages only signed in user can access

require('dotenv').config();
const pool = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

router.use(bodyParser.json());

router.get('/:username', (req, res) => {
    const username = req.params.username;
    pool.query('SELECT bio, pfp FROM users WHERE username = ?', [username], (err, results) => {
        if (err) return res.status(500).json({ message: 'Error with database query' });
        if (results.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json(results[0]);
    });
});

module.exports = router;