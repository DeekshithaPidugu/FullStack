// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
// Serve static files (like HTML, CSS, JS) from "public" folder
app.use(express.static('public'));

// Serve your signup page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'loginpage.html'));
});

// Handle the form POST (use POST for submissions)
app.post('/submit', (req, res) => {
  console.log(req.body); // Shows submitted data in terminal
  // Here, one can do validation or save to database if needed
  res.send('<h2 style="text-align:center; margin-top:20%;">Form submitted successfully!</h2>');
});

// Start the server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));