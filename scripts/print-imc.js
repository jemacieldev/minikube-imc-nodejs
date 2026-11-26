// Abre a calculadora no navegador (Chromium), calcula um IMC e salva o print.
const { chromium } = require("playwright");
(async () => {
  const url = process.argv[2];
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({ viewport: { width: 1280, height: 800 } });
  await pagina.goto(url);
  await pagina.fill("#kilos", "70");
  await pagina.fill("#altura", "175");
  await pagina.click("button[type=submit]");
  await pagina.waitForTimeout(800);
  console.log("URL:", url, "| IMC:", await pagina.innerText("#imc"), "|", await pagina.innerText("#classe"), "|", await pagina.innerText("#pod"));
  await pagina.screenshot({ path: "print-calculadora-imc.png" });
  await navegador.close();
})();
