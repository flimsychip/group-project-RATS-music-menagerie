// set up
const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

// other files
const { getAccessToken } = require('../utils/getAccessToken');

require('dotenv').config();
// let accessToken = process.env.SPOTIFY_ACCESS_TOKEN;
// const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN; // might have to ditch this and just get an access token for each demo... can't figure out how to get a refresh token from spotify :(
// const clientId = process.env.SPOTIFY_CLIENT_ID;
// const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

// ^^ can delete b/c getAccessToken() handles this assignment

router.get('/', async (req, res) => {
    const { q, type } = req.query;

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

    // // token expired -- refresh it  <-- NO LONGER NEED, getAccessToken() handles this
    // if (apiRes.status === 401) {
    //   console.log('Access token expired. Refreshing...');
    //   const newToken = await refreshAccessToken(refreshToken, clientId, clientSecret);

    //   if (!newToken) {
    //     console.error('Failed to refresh access token');
    //     return res.status(500).json({ error: 'Could not refresh token' });
    //   }

    //   accessToken = newToken;

    //   // retry request
    //   apiRes = await fetch(searchUrl, {
    //     headers: { 'Authorization': `Bearer ${accessToken}` }
    //   });
    // }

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

router.get('/random', async(req, res) => {
    // FIX: do stuff
    res.json({ success: true });
});

module.exports = router;