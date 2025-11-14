const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

// Serve static frontend
app.use(express.static(path.join(__dirname, 'frontend', 'build')));

// Mock ChatGPT-like API endpoint
app.post('/api/chat', (req, res) => {
  const { messages } = req.body;
  const userMessage = messages[messages.length - 1]?.content || '';
  // Simple mock: echo back with “MockGPT” format
  const botReply = `You said: "${userMessage}". [This is a mock AI reply.]`;

  res.json({ reply: botReply });
});

// Fallback to allow React Router
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'build', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));