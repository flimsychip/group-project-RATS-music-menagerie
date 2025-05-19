// set up
const express = require('express');
const path = require('path');
const app = express();
const bodyParser = require('body-parser');
const port = 8251; // using one person's cuz idk how otherwise 
// 8253 - Allie
// 8251 - Rosa
// 8272 - Trish

// other files
const authRoutes = require('./routes/auth');
const searchRoutes = require('./routes/search');
const userinfoRoutes = require('./routes/user_routes');

// middleware
app.use(express.static(path.join(__dirname, 'public'))); // !!! make all links relative to public
app.use(bodyParser.json());
app.use('/auth', authRoutes);
app.use('/search', searchRoutes);
app.use('/user', userinfoRoutes);

// so index doesn't stick out :)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'index.html'));
});

app.get('/pages/user_profile/:username', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'user_profile.html'));
});

app.get('/pages/user_profile/:username/lists', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'lists.html'));
});

app.get('/pages/user_profile/:username/settings', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'settings.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Listening on http://csc317.rcc.at.sfsu.edu:${port}/`);
});