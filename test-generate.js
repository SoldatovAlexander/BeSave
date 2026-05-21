import http from 'http';
const req = http.request({
  hostname: 'localhost',
  port: 3000,
  path: '/api/generate-news',
  method: 'POST'
}, (res) => {
  let output = '';
  res.on('data', chunk => output += chunk);
  res.on('end', () => console.log('Response:', output));
});
req.on('error', e => console.error(e));
req.end();
