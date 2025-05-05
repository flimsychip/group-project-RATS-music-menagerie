// might have to ditch this and just get an access token for each demo... can't figure out how to get 
// a refresh token from spotify :(

/*const fetchRefresh = require('node-fetch');

module.exports = async function(refreshToken, clientId, clientSecret) {
    const resp = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' +
          Buffer.from(`${clientId}:${clientSecret}`).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        grant_type:    'refresh_token',
        refresh_token: refreshToken
      })
    });
    if (!resp.ok) return null;
    const { access_token } = await resp.json();
    return access_token;
  };  */
  