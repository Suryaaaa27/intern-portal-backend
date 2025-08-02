const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());

// Dummy intern data
const intern = require('./data/intern.json');
const leaderboard = require('./data/leaderboard.json');

app.get('/api/intern-data', (req, res) => {
  res.json(intern);
});

app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboard);
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
