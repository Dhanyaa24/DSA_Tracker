// Revision tracker: zero-dependency Node server.
// Run: node server.js   then open http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const INDEX = path.join(__dirname, 'index.html');
const EMPTY = { settings: { shaky: 1, okay: 4, solid: 7 }, problems: [] };

function load() {
  try {
    const d = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return { settings: { ...EMPTY.settings, ...(d.settings || {}) }, problems: Array.isArray(d.problems) ? d.problems : [] };
  } catch (e) {
    return JSON.parse(JSON.stringify(EMPTY));
  }
}

function save(state) {
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2));
  fs.renameSync(tmp, DATA_FILE); // atomic, so a crash never leaves half a file
}

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  if (req.method === 'GET' && (url === '/' || url === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(INDEX));
  }
  if (req.method === 'GET' && url === '/api/state') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(load()));
  }
  if (req.method === 'PUT' && url === '/api/state') {
    let body = '';
    req.on('data', (c) => {
      body += c;
      if (body.length > 5e6) req.destroy();
    });
    req.on('end', () => {
      try {
        const s = JSON.parse(body);
        if (!s || !Array.isArray(s.problems)) throw new Error('bad shape');
        save(s);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end('{"ok":false}');
      }
    });
    return;
  }
  res.writeHead(404);
  res.end('Not found');
});

// Bind to localhost only so nothing else on your network can reach your data.
server.listen(PORT, '127.0.0.1', () => {
  console.log('Revision tracker running at http://localhost:' + PORT);
  console.log('Your data is saved in ' + DATA_FILE);
});
