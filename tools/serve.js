#!/usr/bin/env node
/* 本地静态服务器：构建产物用绝对路径 + ES module，必须通过 HTTP 打开。
 *   npm run serve          -> 自动找空闲端口（默认从 8899 开始）
 *   npm run serve 9000     -> 从指定端口开始
 * 端口被占用时会自动 +1 重试，并在控制台打印实际地址。
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const START_PORT = Number(process.argv[2] || process.env.PORT || 8899);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
};

function handle(req, res) {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let file = path.join(ROOT, urlPath);

  try {
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      file = path.join(file, 'index.html');
    }
  } catch (e) { /* ignore */ }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 ' + urlPath);
      return;
    }
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(data);
  });
}

function listen(port, attempt) {
  const server = http.createServer(handle);

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && attempt < 20) {
      console.log(`端口 ${port} 已被占用，尝试 ${port + 1} ...`);
      listen(port + 1, attempt + 1);
      return;
    }
    console.error('启动失败：' + err.message);
    process.exit(1);
  });

  server.listen(port, () => {
    console.log('');
    console.log('  XILI-AI 官网   http://127.0.0.1:' + port + '/');
    console.log('  在线演示       http://127.0.0.1:' + port + '/demo/XiLiKnowledgeBaseManagementSystem/');
    console.log('');
    console.log('  Ctrl+C 停止');
    console.log('');
  });
}

listen(START_PORT, 0);
