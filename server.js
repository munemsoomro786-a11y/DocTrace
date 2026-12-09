const http = require('http');
const fs = require('fs');
const path = require('path');

const apiHandler = require('./api/index');

const PORT = Number(process.env.PORT) || 8099;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0].replace(/\/+$/, '') || '/';

  // 1. Unified API Router
  if (urlPath.startsWith('/api/')) {
    await apiHandler(req, res);
    return;
  }

  // 2. Block private directories and backend source from static serving
  if (
    urlPath.startsWith('/data') ||
    urlPath.startsWith('/.git') ||
    urlPath === '/server.js' ||
    urlPath === '/package.json'
  ) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  // 3. Static Files
  const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const resolved = path.resolve(ROOT, relPath);
  if (!resolved.startsWith(ROOT)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }

  const ext = path.extname(resolved).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
  });
  fs.createReadStream(resolved).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`DocTrace server running at http://127.0.0.1:${PORT}`);
});
