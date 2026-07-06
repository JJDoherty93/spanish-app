// Trivial static file server for local dev / LAN testing.
// Binds 0.0.0.0 so you can open it from your iPhone on the same Wi-Fi:
//   http://<your-PC-LAN-IP>:3000
// Note: the service worker (offline caching) will NOT register over plain
// http://<LAN-IP> on iOS — that needs HTTPS. For the real install/offline
// test, deploy to GitHub Pages (see CLAUDE.md).
//
// No dependency required — uses only Node's built-in http + fs modules,
// so you can run it with a bare `node server.cjs` even before `npm install`.

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';

  // Prevent path traversal.
  const filePath = path.normalize(path.join(ROOT, urlPath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found: ' + urlPath);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      // Serve everything no-cache during dev so updates land immediately.
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const nets = os.networkInterfaces();
  const lanIps = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) lanIps.push(net.address);
    }
  }
  console.log('\nAprende (Spanish) running:');
  console.log('  Local:  http://localhost:' + PORT);
  lanIps.forEach((ip) => console.log('  LAN:    http://' + ip + ':' + PORT + '  <- open this on your iPhone'));
  console.log('\n(Service worker/offline needs HTTPS — deploy to GitHub Pages for the real install test.)\n');
});
