#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const SKILL_NAME = 'VerbaDOC';
const ROOT = path.resolve(__dirname, '..');

const TARGETS = {
  opencode: () => path.join(os.homedir(), '.config', 'opencode', 'skills', SKILL_NAME),
  claude: () => path.join(os.homedir(), '.claude', 'skills', SKILL_NAME),
  gemini: () => path.join(os.homedir(), '.gemini', 'skills', SKILL_NAME),
  codex: () => path.join(os.homedir(), '.codex', 'skills', SKILL_NAME),
};

const SKIP = new Set(['node_modules', '.git', 'cli', 'package.json', 'package-lock.json', 'README.md']);

function parseArgs(argv) {
  const opts = { platforms: Object.keys(TARGETS), dest: null, dryRun: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--platform') opts.platforms = String(argv[++i] || '').split(',').map((s) => s.trim()).filter(Boolean);
    else if (a === '--dest') opts.dest = argv[++i] || null;
    else if (a.startsWith('--platform=')) opts.platforms = a.slice('--platform='.length).split(',').map((s) => s.trim()).filter(Boolean);
    else if (a.startsWith('--dest=')) opts.dest = a.slice('--dest='.length);
    else throw new Error(`unknown argument: ${a}`);
  }
  return opts;
}

function collectFiles(dir, base, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (base === ROOT && SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = path.relative(ROOT, full);
    if (entry.isDirectory()) collectFiles(full, base, out);
    else if (entry.isFile()) out.push({ from: full, rel });
  }
  return out;
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`verbadoc: ${err.message}`);
    process.exit(2);
  }
  if (opts.help) {
    console.log([
      'VerbaDOC installer',
      '',
      'Usage:',
      '  npx -y github:frzz969/VerbaDOC verbadoc [--platform opencode,claude,gemini,codex] [--dry-run]',
      '  npx -y github:frzz969/VerbaDOC verbadoc [--dest <path>]',
      '',
      'Options:',
      '  --platform <list>  comma-separated platforms (default: all)',
      '  --dest <path>      copy the skill folder to this exact path instead',
      '  --dry-run          print intended copies without writing',
      '  --help             show this help',
    ].join('\n'));
    return;
  }

  const jobs = [];
  if (opts.dest) {
    jobs.push({ platform: 'custom', dest: path.resolve(opts.dest) });
  } else {
    for (const name of opts.platforms) {
      const make = TARGETS[name];
      if (!make) {
        console.error(`verbadoc: unknown platform "${name}" (known: ${Object.keys(TARGETS).join(', ')})`);
        process.exit(2);
      }
      jobs.push({ platform: name, dest: make() });
    }
  }

  const files = collectFiles(ROOT, ROOT, []);
  if (!files.some((f) => f.rel === 'SKILL.md')) {
    console.error('verbadoc: SKILL.md not found in package root; refusing to install.');
    process.exit(1);
  }

  for (const job of jobs) {
    console.log(`${opts.dryRun ? '[dry-run] ' : ''}${job.platform} -> ${job.dest} (${files.length} files)`);
    if (opts.dryRun) continue;
    fs.mkdirSync(job.dest, { recursive: true });
    for (const f of files) {
      const to = path.join(job.dest, f.rel);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(f.from, to);
    }
  }
  console.log('verbadoc: done. Restart your agent so it discovers the VerbaDOC skill.');
}

main();
