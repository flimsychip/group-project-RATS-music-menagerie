// USED BY USER_PROFILE.JS, SETTINGS.JS, (to be added) LISTS.JS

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
    pool.query('select id, bio, pfp from users where username = ?', [req.params.username], (err, results) => {
        if (err) return res.status(500).json({ message: 'Error with database query' });
        if (results.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json(results[0]);
    });
});

router.get('/:username/settings', authJwt, (req, res) => {
    const theme = req.query.theme;
    const bio = req.query.bio;
    const pfp = req.query.pfp;
    pool.query('select id from users where username = ?', [req.params.username], (err, results) => {
        if(err) return res.status(500).json({ message: 'Error with database query' });
        const userID = results[0].id;

        if(theme) {
            pool.query('update settings set theme = ? where user_id = ?', [theme, userID], (err) => {
                if(err) return res.status(500).json({ message: 'Error with database query' });
                res.json({success: true});
            });
        } else if(bio) {
            pool.query('update users set bio = ? where username = ?', [bio, req.params.username], (err) => {
                if(err) return res.status(500).json({ message: 'Error with database query' });
                res.json({success: true});
            });
        } else if(pfp) {
            pool.query('update users set pfp = ? where username = ?', [pfp, req.params.username], (err) => {
                if(err) return res.status(500).json({ message: 'Error with database query' });
                res.json({success: true});
            });
        } else {
            pool.query('select theme from settings where user_id = ?', [userID], (err, results) => {
                if(err) return res.status(500).json({ message: 'Error with database query' });
                if(results.length === 0) return res.status(404).json({ message: 'User not found' });
                res.json(results[0]);
            });
        }
    });
});

router.get('/:username/history', (req, res) => {
    const type = req.query.type;
    pool.query('select id from users where username = ?', [req.params.username], (err, results) => {
        if(err) return res.status(500).json({ message: 'Error with database query' });
        const userID = results[0].id;

        pool.query('select * from history where user_id = ? and query_type = ? order by time desc', [userID, type], (err, results) => {
            if (err) return res.status(500).json({ message: 'Error with database query' });
            if (results.length === 0) return res.status(404).json({ message: 'User not found' });
            res.json(results);
        });
    });
});

// FIXME: LISTS NOT IN DB YET
router.get('/:username/lists', authJwt, (req, res) => {
});

module.exports = router;