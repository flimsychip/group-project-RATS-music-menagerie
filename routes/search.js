// USED BY SEARCH_RESULT.JS

// set up
const express = require('express');
const fetch = require('node-fetch');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const router = express.Router();

// other files
const { getAccessToken } = require('../utils/getAccessToken');

require('dotenv').config();
const pool = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

router.use(bodyParser.json());

router.get('/', async (req, res) => {
  const { q, type, username } = req.query;

  if (!q || !type) {
    return res.status(400).json({ error: 'Missing query parameters: q and type are required' });
  }

  try {
    const accessToken = await getAccessToken();

    const searchUrl = new URL('https://api.spotify.com/v1/search');
    searchUrl.searchParams.set('q', q);
    searchUrl.searchParams.set('type', type);
    searchUrl.searchParams.set('limit', 10);

    const apiRes = await fetch(searchUrl, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    pool.query('select id from users where username = ?', [username], (err, results) => {
        if(err) return res.status(500).json({ message: 'Error with database query' });
        const userID = results[0].id;

        pool.query('insert into history (user_id, query_type, query) values (?, ?, ?)', [userID, type, q], (err) => {
            if(err) return res.status(500).json({ message: 'Error with database query' });
        });
    });

    if (!apiRes.ok) { // if API responds with error code
      const errorData = await apiRes.json();
      return res.status(apiRes.status).json({ error: errorData.error || 'Spotify API error' });
    }

    const data = await apiRes.json();
    const key = type === 'album' ? 'albums' : 'tracks';
    res.json(data[key]?.items || []);
  } catch (err) {
    console.error('Spotify search error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;