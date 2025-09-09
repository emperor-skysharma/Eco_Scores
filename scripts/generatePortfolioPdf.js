/**

generatePortfolioPdf.js

Simple stub: in production use Puppeteer or PDFKit.

This script accepts a JSON portfolio and writes a simple HTML -> PDF (TODO).
*/
import fs from "fs";
const out = process.argv[2] || "portfolio.json";
const htmlOut = "portfolio_preview.html";
const json = JSON.parse(fs.readFileSync(out, "utf8"));
const html = `<!doctype html><html><head><meta charset="utf-8"><title>${json.name || "Portfolio"}</title></head><body><h1>${json.name || "Portfolio"}</h1><pre>${JSON.stringify(json, null, 2)}</pre></body></html>`;
fs.writeFileSync(htmlOut, html);
console.log("Wrote", htmlOut, "- use Puppeteer to convert to PDF in production.");