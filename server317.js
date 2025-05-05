// set up express server + imports + env
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const app = express();
const port = 8253; // idk this is my port idk how we handle this - allie
const refreshAccessToken = require('./refreshAccessToken');

require('dotenv').config();
let accessToken = process.env.SPOTIFY_ACCESS_TOKEN;
const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN; // NEEDS TO BE ADDED
const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

// serve from public
app.use(express.static(path.join(__dirname, 'public')));

// const fs = require('fs'); (what is this) (is this filestream -- if so we don't need?)
// ^^ this is just from the template; ignore/delete

app.listen(port, '0.0.0.0', () => {
  console.log(`Listening on http://csc317.rcc.at.sfsu.edu:${port}/`);
});

// search route
app.get('/search', async (req, res) => {
    const { q, type } = req.query;
    const searchUrl = new URL('https://api.spotify.com/v1/search');
    searchUrl.searchParams.set('q', q);
    searchUrl.searchParams.set('type', type);
    searchUrl.searchParams.set('limit', 10);

    // first request
    let apiRes = await fetch(searchUrl, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
    });

    // token expired -- refresh it
    if (apiRes.status === 401) {
      console.log('Access token expired. Refreshing...');
      const newToken = await refreshAccessToken(refreshToken, clientId, clientSecret);
      if (!newToken) {
        console.error('Failed to refresh access token');
        return res.status(500).json({ error: 'Could not refresh token' });
      }

      accessToken = newToken;

      // retry request
      apiRes = await fetch(searchUrl, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
    }

    const data = await apiRes.json();
    const key = type === 'album' ? 'albums' : 'tracks';
    res.json(data[key]?.items || []);
})