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
  cursor: () => path.join(os.homedir(), '.cursor', 'skills', SKILL_NAME),
  windsurf: () => path.join(os.homedir(), '.windsurf', 'skills', SKILL_NAME),
};

// Explicit allowlist: only these files and directories are ever copied.
const ALLOW_FILES = ['SKILL.md', 'AGENTS.md', 'CLAUDE.md', 'GEMINI.md'];
const ALLOW_DIRS = ['references', '.claude', '.cursor', '.gemini', '.opencode', '.codex', '.windsurf'];

function nextValue(argv, i, flag) {
  const v = argv[i + 1];
  if (v === undefined || v.startsWith('--')) {
    throw new Error(`missing value for ${flag}`);
  }
  return v;
}

function parseArgs(argv) {
  const opts = { platforms: Object.keys(TARGETS), dest: null, dryRun: false, force: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--force') opts.force = true;
    else if (a === '--platform') {
      opts.platforms = String(nextValue(argv, i, '--platform')).split(',').map((s) => s.trim()).filter(Boolean);
      i++;
    } else if (a === '--dest') {
      opts.dest = nextValue(argv, i, '--dest');
      i++;
    } else if (a.startsWith('--platform=')) {
      const v = a.slice('--platform='.length);
      if (!v) throw new Error('missing value for --platform');
      opts.platforms = v.split(',').map((s) => s.trim()).filter(Boolean);
    } else if (a.startsWith('--dest=')) {
      const v = a.slice('--dest='.length);
      if (!v) throw new Error('missing value for --dest');
      opts.dest = v;
    } else throw new Error(`unknown argument: ${a}`);
  }
  if (opts.platforms.length === 0) throw new Error('missing value for --platform');
  for (const name of opts.platforms) {
    if (!TARGETS[name]) {
      throw new Error(`unknown platform "${name}" (known: ${Object.keys(TARGETS).join(', ')})`);
    }
  }
  return opts;
}

function collectFrom(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectFrom(full, out);
    else if (entry.isFile()) out.push({ from: full, rel: path.relative(ROOT, full) });
  }
}

function collectFiles() {
  const out = [];
  for (const rel of ALLOW_FILES) {
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full)) out.push({ from: full, rel });
  }
  for (const rel of ALLOW_DIRS) {
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full) && fs.statSync(full).isDirectory()) collectFrom(full, out);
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
      '  npx -y github:frzz969/VerbaDOC verbadoc [--platform opencode,claude,gemini,codex,cursor,windsurf] [--dry-run]',
      '  npx -y github:frzz969/VerbaDOC verbadoc [--dest <path>] [--force]',
      '',
      'Options:',
      '  --platform <list>  comma-separated platforms (default: all)',
      '  --dest <path>      copy the skill folder to this exact path instead',
      '  --force            allow copying into a non-empty --dest directory',
      '  --dry-run          print intended copies without writing',
      '  --help             show this help',
    ].join('\n'));
    return;
  }

  const jobs = [];
  if (opts.dest) {
    const dest = path.resolve(opts.dest);
    if (!opts.dryRun && !opts.force && fs.existsSync(dest) && fs.readdirSync(dest).length > 0) {
      console.error(`verbadoc: --dest "${dest}" is not empty; pass --force to overwrite into it`);
      process.exit(2);
    }
    jobs.push({ platform: 'custom', dest });
  } else {
    for (const name of opts.platforms) {
      jobs.push({ platform: name, dest: TARGETS[name]() });
    }
  }

  const files = collectFiles();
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
