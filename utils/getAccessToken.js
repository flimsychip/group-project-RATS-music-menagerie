// set up
const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

require('dotenv').config();
var client_id = process.env.SPOTIFY_CLIENT_ID;
var client_secret = process.env.SPOTIFY_CLIENT_SECRET;

//  ***WORK IN PROGRESS***
// sends authorization request to Spotify to verify client credentials 
var authOptions = {
  url: 'https://accounts.spotify.com/api/token',
  headers: {
    'Authorization': 'Basic ' + (new Buffer.from(client_id + ':' + client_secret).toString('base64'))
  },
  form: {
    grant_type: 'client_credentials'
  },
  json: true
};

// SUCCESSFUL RESPONSE RESULTS IN ACCESS TOKEN
request.post(authOptions, function(error, response, body) {
  if (!error && response.statusCode === 200) {
    var token = body.access_token;
  }
});
