// Copie l'app dans www/ et remplace Google Fonts par la police embarquée (hors ligne)
import { mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
const W = [400, 600, 700, 800];
rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
let css = '';
for (const w of W) {
  const f = `nunito-latin-${w}-normal.woff2`;
  copyFileSync(`node_modules/@fontsource/nunito/files/${f}`, `www/fonts/${f}`);
  css += `@font-face{font-family:Nunito;font-style:normal;font-display:swap;font-weight:${w};src:url(${f}) format('woff2')}\n`;
}
writeFileSync('www/fonts/nunito.css', css);
let html = readFileSync('src/index.html', 'utf8');
html = html.replace(/<link rel="preconnect"[^\n]*\n/, '')
           .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link href="fonts/nunito.css" rel="stylesheet">');
if (html.includes('googleapis')) throw new Error('Lien Google Fonts restant');
writeFileSync('www/index.html', html);
console.log('www/ prêt');
