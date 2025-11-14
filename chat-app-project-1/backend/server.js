const express = require('express');
const path = require('path');
const mockData = require('./mockData');

const app = express();
app.use(express.json());

// Simple chat API endpoint using mockData
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  res.json({ reply: mockData.getReply(message) });
});

// Serve frontend build (for production)
app.use(express.static(path.join(__dirname, '../frontend/build')));

// Fallback to React on unmatched routes
app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'))
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});