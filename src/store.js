import fs from 'node:fs/promises';
import path from 'node:path';

export const DATA_DIR = path.resolve(process.cwd(), 'data');

export async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readJson(name, fallback) {
  const file = path.join(DATA_DIR, name);
  try {
    const raw = await fs.readFile(file, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') return fallback;
    throw new Error(`Could not read ${file}: ${error.message}`);
  }
}

export async function writeJson(name, value) {
  await ensureDataDir();
  await fs.writeFile(path.join(DATA_DIR, name), `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

export async function appendJsonl(name, value) {
  await ensureDataDir();
  await fs.appendFile(path.join(DATA_DIR, name), `${JSON.stringify(value)}\n`, 'utf8');
}

function csvCell(value) {
  if (value == null) return '""';
  const text = Array.isArray(value) ? value.join(' | ') : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

export async function writeCsv(name, rows, headers) {
  const lines = [headers.map(csvCell).join(',')];

  for (const row of rows) {
    lines.push(headers.map((header) => csvCell(row[header])).join(','));
  }

  await ensureDataDir();
  // UTF-8 BOM so Arabic text opens correctly in Excel.
  await fs.writeFile(path.join(DATA_DIR, name), `\uFEFF${lines.join('\r\n')}\r\n`, 'utf8');
}
