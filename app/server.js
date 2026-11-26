// Servidor Node.js da Calculadora de IMC.
// Usa apenas módulos nativos do Node (http, fs, path, os): não precisa de npm install.
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORTA = process.env.PORT || 3000;
const PASTA_PUBLICA = path.join(__dirname, "public");
const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };

const servidor = http.createServer((req, res) => {
  // Rota de saúde usada pelo Kubernetes (liveness/readiness probe)
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", pod: os.hostname() }));
  }

  // Informa qual pod respondeu (aparece no rodapé da página)
  if (req.url === "/pod") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ pod: os.hostname() }));
  }

  // Arquivos estáticos da calculadora
  const arquivo = req.url === "/" ? "index.html" : path.normalize(req.url).replace(/^(\.\.[/\\])+/, "");
  const caminho = path.join(PASTA_PUBLICA, arquivo);
  fs.readFile(caminho, (erro, conteudo) => {
    if (erro) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Página não encontrada");
    }
    res.writeHead(200, { "Content-Type": TIPOS[path.extname(caminho)] || "application/octet-stream" });
    res.end(conteudo);
  });
});

servidor.listen(PORTA, () => {
  console.log(`Calculadora de IMC rodando na porta ${PORTA} (pod ${os.hostname()})`);
});
