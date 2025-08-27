const express = require('express');
const ip = require('ip');

const app = express();

app.get('/', (req, res) => {
  try {
    const serviceIp = ip.address();
    return res.json({ 
      ping: 'pong',
      message: serviceIp
    });
  } catch (error) {
    console.error('Route error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(3000, (err) => {
  if (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
  console.log('Server is running on port 3000');
  console.log('Visit: http://localhost:3000');
});

// Handle uncaught errors
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});