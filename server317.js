// set up
const express = require('express');
const path = require('path');
const app = express();
const bodyParser = require('body-parser');
const port = 8253; // using one person's cuz idk how to deal w endpoint routing otherwise

// other files
const authRoutes = require('./routes/auth');
const searchRoutes = require('./routes/search');
const userinfoRoutes = require('./routes/userinfo');

// middleware
app.use(express.static(path.join(__dirname, 'public'))); // !!! make all links relative to public
app.use(bodyParser.json());
app.use('/auth', authRoutes);
app.use('/search', searchRoutes);
app.use('/user', userinfoRoutes);

// so our files are nice and pretty :)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'index.html'));
});

app.get('/pages/user_profile/:username', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'user_profile.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Listening on http://csc317.rcc.at.sfsu.edu:${port}/`);
});