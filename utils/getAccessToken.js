// Gets access token from Spotify and caches (tracks expiration)
const fetch = require('node-fetch');
require('dotenv').config();

let cachedToken = null;
let tokenExpiresAt = 0; // timestamp in ms

async function getAccessToken() {
  const now = Date.now();

  // check if token is still valid
  if (cachedToken && now < tokenExpiresAt) {
    return cachedToken;
  }

  // fetch new token
  const clientID = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientID,
      client_secret: clientSecret
    })
  });

  const data = await response.json();

  if (!response.ok) {
    console.error('Failed to fetch access token:', data);
    throw new Error('Could not get access token');
  }

  cachedToken = data.access_token;
  tokenExpiresAt = now + data.expires_in * 1000; // expires_in is in seconds

  return cachedToken;
}

module.exports = { getAccessToken };

// EXAMPLE OF JSON RESPONSE (from Spotify Dev Tools):
// {
//   "access_token": "BQDBKJ5eo5jxbtpWjVOj7ryS84khybFpP_lTqzV7uV-T_m0cTfwvdn5BnBSKPxKgEb11",
//   "token_type": "Bearer",
//   "expires_in": 3600
// }

