// Helyi fejlesztői szerver (Node.js, külső csomag nélkül).
// Indítás: npm start  →  http://localhost:3000
// Vercelen az /api mappa fájljai serverless függvényként futnak, a /public statikusan.

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const routes = {
  '/api/services': require('./api/services'),
  '/api/quote': require('./api/quote'),
  '/api/contact': require('./api/contact')
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function serveStatic(req, res) {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let filePath = path.normalize(path.join(PUBLIC_DIR, urlPath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.statusCode = 403;
    return res.end('Forbidden');
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end('<h1>404 – Az oldal nem található</h1>');
    }
    res.setHeader('Content-Type', MIME[path.extname(filePath)] || 'application/octet-stream');
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://x').pathname.replace(/\/$/, '');
  const handler = routes[pathname];
  try {
    if (handler) return await handler(req, res);
    serveStatic(req, res);
  } catch (err) {
    console.error(err);
    res.statusCode = 500;
    res.end('Szerverhiba');
  }
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`ZöldVonal Kert fut: http://localhost:${PORT}`));
}

module.exports = server;
