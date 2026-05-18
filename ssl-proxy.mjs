import https from 'https';
import http from 'http';
import fs from 'fs';
import { URL } from 'url';

const TARGET = 'http://localhost:3010';
const HTTPS_PORT = 3443;
const cert = fs.readFileSync('/root/projects/photo-booth-mvp/.ssl/cert.pem');
const key = fs.readFileSync('/root/projects/photo-booth-mvp/.ssl/key.pem');

const server = https.createServer({ cert, key }, (req, res) => {
  const url = new URL(req.url, TARGET);
  const proxyReq = http.request(url, {
    method: req.method,
    headers: { ...req.headers, host: url.host },
  }, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res);
  });
  proxyReq.on('error', (err) => {
    console.error('proxy error:', err.message);
    res.writeHead(502);
    res.end('Bad Gateway');
  });
  req.pipe(proxyReq);
});

server.listen(HTTPS_PORT, '0.0.0.0', () => {
  console.log(`HTTPS proxy listening on 0.0.0.0:${HTTPS_PORT} -> ${TARGET}`);
});
