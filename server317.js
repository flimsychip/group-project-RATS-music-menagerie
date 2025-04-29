const express = require('express');
const path = require('path');

const app = express();
const port = 3000;
const StaticDirectory = path.join(__dirname, 'public');

// const fs = require('fs'); (what is this)

// Set up a route for the home page (from template)

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}/`);
});