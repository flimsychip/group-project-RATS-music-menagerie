// set up
const express = require('express');
const path = require('path');
const app = express();
const bodyParser = require('body-parser');

// other files
const authRoutes = require('./routes/auth');
const searchRoutes = require('./routes/search');

require('dotenv').config();
const port = process.env.PORT;

// middleware
app.use(express.static(path.join(__dirname, 'public'))); // !!! make all links relative to public
app.use(bodyParser.json());
app.use('/auth', authRoutes);
app.use('/search', searchRoutes);

// so our files are nice and pretty :)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Listening on http://csc317.rcc.at.sfsu.edu:${port}/`);
});