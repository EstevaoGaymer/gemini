/**
 * Simple HTTP Server para servir arquivos estáticos (Desenvolvimento)
 * Para produção, use um servidor real como Nginx ou Apache
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const FRONTEND_DIR = __dirname;

// Tipos MIME
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  // Parse URL
  let filePath = path.join(FRONTEND_DIR, req.url);
  
  // Se for diretório, servir index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  // Se arquivo não existir e não for .html, retornar 404
  if (!fs.existsSync(filePath)) {
    if (path.extname(filePath) === '' || path.extname(filePath) === '.html') {
      filePath = path.join(FRONTEND_DIR, 'index.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - Arquivo não encontrado</h1>', 'utf-8');
      return;
    }
  }

  // Ler arquivo
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h1>500 - Erro no servidor</h1>', 'utf-8');
      return;
    }

    // Determinar tipo MIME
    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    // Headers
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*',
    });

    res.end(data, 'utf-8');
  });
});

server.listen(PORT, () => {
  console.log(`✅ Frontend servidor rodando em http://localhost:${PORT}`);
  console.log(`📁 Servindo arquivos de: ${FRONTEND_DIR}`);
  console.log(`\n⚠️  Para produção, use um servidor real (Nginx, Apache, ou Vercel/Netlify)`);
});
