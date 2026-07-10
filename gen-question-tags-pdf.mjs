// Generate question-tags-exercises.pdf from the HTML workbook pages.
import { spawn } from 'node:child_process';
import { stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const html = join(root, 'question-tags-exercises.html');
const out = join(root, 'question-tags-exercises.pdf');
const chrome = process.env.CHROME_BIN || '/usr/bin/google-chrome-stable';

const args = [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--no-pdf-header-footer',
  '--virtual-time-budget=3000',
  `--print-to-pdf=${out}`,
  `file://${html}`,
];

await new Promise((resolve, reject) => {
  const child = spawn(chrome, args, { stdio: 'inherit' });
  child.on('error', reject);
  child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`Chrome exited ${code}`))));
});

const s = await stat(out);
console.log(`Generated ${out} (${(s.size / 1024).toFixed(0)} KB)`);
