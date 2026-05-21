import http from 'http';

const data = JSON.stringify({
  title: "Test Test",
  excerpt: "test",
  content: "test test",
  originalUrl: "http://example.com/test",
  category: "Утечка данных",
  svgImage: "<svg></svg>"
});

const req = http.request({
  hostname: 'localhost',
  port: 3000,
  path: '/api/save-news',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
}, (res) => {
  let output = '';
  res.on('data', chunk => output += chunk);
  res.on('end', () => console.log('Response:', output));
});

req.on('error', e => console.error(e));
req.write(data);
req.end();
