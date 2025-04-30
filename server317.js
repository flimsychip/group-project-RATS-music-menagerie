const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const port = 3000;
const StaticDirectory = path.join(__dirname, 'public');

const accessToken = process.env.SPOTIFY_ACCESS_TOKEN;

// const fs = require('fs'); (what is this)

// Set up a route for the home page (from template)

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}/`);
});

// REFRESHING ACCESS TOKEN
const refreshAccessToken = require('./refreshAccessToken');

accessToken = process.env.SPOTIFY_ACCESS_TOKEN;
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

makeSpotifyRequest(); // set up endpoint 

// END REFRESHING ACCESS TOKEN


