#!/usr/bin/env node
// scripts/create.mjs — templates/api,webを単体動作可能な形でコピーして新規プロジェクトを作る
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format } from 'prettier';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const prettierOptions = JSON.parse(readFileSync(join(root, '.prettierrc'), 'utf8'));
const args = process.argv.slice(2);

// 生成したJSONもformat:checkで落ちないよう、リポジトリの.prettierrcで整形して書き出す
async function writeJson(path, value) {
  const text = await format(JSON.stringify(value), { ...prettierOptions, filepath: path });
  writeFileSync(path, text, 'utf8');
}

function getArg(flag) {
  const idx = args.indexOf(flag);
  if (idx === -1 || idx + 1 >= args.length) return undefined;
  const val = args[idx + 1];
  return val && !val.startsWith('--') ? val : undefined;
}

const kind = getArg('--kind');
const name = getArg('--name');

if (!kind || !['api', 'web'].includes(kind) || !name) {
  console.error('使い方: node scripts/create.mjs --kind api|web --name <dir>');
  process.exit(1);
}

const src = join(root, 'templates', kind);
const dest = resolve(process.cwd(), name);

if (existsSync(dest)) {
  console.error(`宛先が既に存在します: ${dest}`);
  process.exit(1);
}

const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.react-router', '.wrangler']);
const copyFilter = sourcePath => !SKIP_DIRS.has(basename(sourcePath));

mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true, filter: copyFilter });

// 1. eslint-plugin-arch をローカル同梱して相対パス依存を解決
const pluginDest = join(dest, 'packages', 'eslint-plugin-arch');
mkdirSync(dirname(pluginDest), { recursive: true });
cpSync(join(root, 'packages', 'eslint-plugin-arch'), pluginDest, {
  recursive: true,
  filter: copyFilter,
});

const pkgPath = join(dest, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
pkg.name = basename(dest);
if (pkg.devDependencies?.['eslint-plugin-arch']) {
  pkg.devDependencies['eslint-plugin-arch'] = 'file:./packages/eslint-plugin-arch';
}
await writeJson(pkgPath, pkg);

// 2. tsconfig.base.json をインライン展開
const tsconfigPath = join(dest, 'tsconfig.json');
const baseTsconfig = JSON.parse(readFileSync(join(root, 'tsconfig.base.json'), 'utf8'));
const templateTsconfig = JSON.parse(readFileSync(tsconfigPath, 'utf8'));
delete templateTsconfig.extends;
templateTsconfig.compilerOptions = {
  ...baseTsconfig.compilerOptions,
  ...templateTsconfig.compilerOptions,
};
await writeJson(tsconfigPath, templateTsconfig);

// 3. .prettierrc と設計ドキュメントを同梱
cpSync(join(root, '.prettierrc'), join(dest, '.prettierrc'));
const archDocName = `ARCHITECTURE-${kind.toUpperCase()}.md`;
mkdirSync(join(dest, 'docs'), { recursive: true });
cpSync(join(root, 'docs', archDocName), join(dest, 'docs', archDocName));

console.log(`作成しました: ${dest} (from templates/${kind})`);
