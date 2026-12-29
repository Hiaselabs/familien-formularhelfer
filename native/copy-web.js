// Kopiert die gebaute App (../docs/app) nach www/, ohne Service Worker (in der App nicht nötig).
const fs = require('fs');
const path = require('path');
const from = path.join(__dirname, '..', 'docs', 'app');
const to = path.join(__dirname, 'www');
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });
fs.rmSync(path.join(to, 'sw.js'), { force: true });
// Einmalige Umzugs-Fassung der alten App (alte Kennung): zeigt oben den Hinweis, wie die Daten in die neue App kommen
if (process.env.ALTE_APP === '1') {
  const f = path.join(to, 'index.html'), s = fs.readFileSync(f, 'utf8');
  if (!s.includes('<script>')) throw new Error('Kein <script> gefunden');
  fs.writeFileSync(f, s.replace('<script>', '<script>window.FH_ALTE_APP=true</script>\n<script>'));
}
console.log('Web-Inhalte kopiert nach', to);
