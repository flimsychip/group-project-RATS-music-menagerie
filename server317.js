const express = require('express');
const path = require('path');
const fetch = require('node-fetch');
const refreshAccessToken = require('./refreshAccessToken');
require('dotenv').config();

// const fs = require('fs'); (what is this)

const app = express();
const port = 3000;
const StaticDirectory = path.join(__dirname, 'public');

let accessToken = process.env.SPOTIFY_ACCESS_TOKEN;

app.use(express.static(StaticDirectory));

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}/`);
});

// REFRESHING ACCESS TOKEN

const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;
const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

async function makeSpotifyRequest() {
  const response = await fetch('https://api.spotify.com/v1/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (response.status === 401) {
    // Token expired — refresh it
    console.log('Access token expired. Refreshing...');
    const newToken = await refreshAccessToken(refreshToken, clientId, clientSecret);
    if (newToken) {
      accessToken = newToken;
      return makeSpotifyRequest(); // Retry request
    } else {
      console.error('Failed to refresh access token');
    }
  } else {
    const data = await response.json();
    console.log(data);
  }
}

//makeSpotifyRequest(); // set up endpoint 


app.get('/search', async (req, res) => {
    const { q, type } = req.query;
    const searchUrl = new URL('https://api.spotify.com/v1/search');
    searchUrl.searchParams.set('q', q);
    searchUrl.searchParams.set('type', type);
    searchUrl.searchParams.set('limit', 10);

    const apiRes = await fetch(searchUrl, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
    });

    const data = await apiRes.json();
    const key = type === 'album' ? 'albums' : 'tracks';
    res.json(data[key].items);
})

// END REFRESHING ACCESS TOKEN


