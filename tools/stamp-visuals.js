#!/usr/bin/env node
'use strict';

/**
 * Adds a content-derived cache stamp to every SVG reference in the org
 * profile README.
 *
 * The stamp is a hash of the generated SVG files themselves, so the URL only
 * changes when a visual actually changes. (The previous timestamp-based stamp
 * rewrote the README on every run, which produced a pointless daily commit
 * and endless rebase conflicts.)
 *
 *   node tools/stamp-visuals.js
 *
 * Run it after gen-visuals.js / gen-sections.js.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const REPO = path.resolve(__dirname, '..');
const VIS = path.join(REPO, 'assets', 'vis');
const PROFILE_REPO = process.env.PROFILE_REPO || path.resolve(REPO, '..', '.github');
const README = path.join(PROFILE_REPO, 'profile', 'README.md');

const log = (...a) => console.log('[stamp]', ...a);

function main() {
  if (!fs.existsSync(README)) {
    log(`skip - no README at ${README}`);
    return;
  }

  const files = fs.readdirSync(VIS).filter((f) => f.endsWith('.svg')).sort();
  if (!files.length) {
    log('skip - no generated SVGs');
    return;
  }

  const hash = crypto.createHash('sha256');
  for (const f of files) {
    hash.update(f);
    hash.update(fs.readFileSync(path.join(VIS, f)));
  }
  const stamp = hash.digest('hex').slice(0, 8);

  const before = fs.readFileSync(README, 'utf8');
  const after = before
    .replace(
      /(https:\/\/raw\.githubusercontent\.com\/Xili-AI\/Xili-AI\.github\.io\/main\/assets\/vis\/[a-z]+\.svg)(\?v=[a-z0-9]+)?/g,
      (_m, url) => `${url}?v=${stamp}`
    )
    .replace(
      /(https:\/\/xili-ai\.github\.io\/assets\/vis\/[a-z]+\.svg)(\?v=[a-z0-9]+)?/g,
      (_m, url) => `${url}?v=${stamp}`
    );

  if (after === before) {
    log(`stamp ${stamp} unchanged`);
    return;
  }
  fs.writeFileSync(README, after, 'utf8');
  log(`stamp ${stamp} applied to ${files.length} assets`);
}

main();
