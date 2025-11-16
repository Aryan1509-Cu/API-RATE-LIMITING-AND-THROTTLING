const express = require('express');
const path = require('path');
const redis = require('./redis-client');

const app = express();
app.use(express.json());
app.use(express.static(__dirname)); // serve index.html

let mode = 'limit';

app.get('/mode', (req, res) => res.json({ mode }));

app.post('/toggle-mode', (req, res) => {
  mode = mode === 'limit' ? 'throttle' : 'limit';
  res.json({ mode });
});

async function handleRequest(req, res) {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const requestCount = await redis.incr(ip);

  let ttl;
  if (requestCount === 1) {
    await redis.expire(ip, 60);
    ttl = 60;
  } else {
    ttl = await redis.ttl(ip);
  }

  if (mode === 'limit') {
    if (requestCount > 20) {
      return res.status(503).json({
        response: 'error',
        type: 'limit',
        callsperminute: requestCount,
        timeleft: ttl
      });
    }
    return res.json({
      response: 'ok',
      type: 'limit',
      callsperminute: requestCount,
      timeleft: ttl
    });
  } else {
    const delay = requestCount > 20 ? (requestCount - 20) * 200 : 0;
    await new Promise(r => setTimeout(r, delay));
    return res.json({
      response: 'ok',
      type: 'throttle',
      delay,
      callsperminute: requestCount,
      timeleft: ttl
    });
  }
}

app.post('/api1', handleRequest);
app.post('/api2', handleRequest);
app.post('/api3', handleRequest);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(3000, () => console.log('Server running on port 3000'));
