#!/usr/bin/env node
// scripts/create.mjs — templates/api,webをコピーして新規プロジェクトを作る
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const kind = args[args.indexOf('--kind') + 1];
const name = args[args.indexOf('--name') + 1];

if (!['api', 'web'].includes(kind) || !name) {
  console.error('使い方: node scripts/create.mjs --kind api|web --name <dir>');
  process.exit(1);
}

const src = join(root, 'templates', kind);
const dest = join(process.cwd(), name);

if (existsSync(dest)) {
  console.error(`宛先が既に存在します: ${dest}`);
  process.exit(1);
}

mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });
console.log(`作成しました: ${dest} (from templates/${kind})`);
