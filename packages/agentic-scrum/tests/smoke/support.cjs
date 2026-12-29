'use strict';
// Helpers of the smoke tests: a garden installed from packed tarballs, programs that refuse and note
// every call, and a comparison of the project files before and after.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const {spawnSync} = require('node:child_process');

const PROGRAMS = ['git', 'gh', 'npm'];
// Registry and tracker credentials never reach a program the tests start.
const CREDENTIALS = /token|_auth|api_?key|password/i;
const tarballs = process.env.SMOKE_TARBALLS ? path.resolve(process.env.SMOKE_TARBALLS) : null;
const skip = tarballs ? false : 'set SMOKE_TARBALLS to a folder with the packed tarballs (the CI composition job does)';
const temp = name => fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), name));
const tarball = name => {
  const file = fs.readdirSync(tarballs).find(f => f.startsWith(`cadence-garden-${name}-`) && /^\d.*\.tgz$/.test(f.slice(`cadence-garden-${name}-`.length)));
  if (!file) throw Error(`No ${name} tarball in ${tarballs}`);
  return 'file:' + path.join(tarballs, file).split(path.sep).join('/');
};

// This package and every Cadence package it needs beside it.
const own = require('../../package.json'), processPackages = [own.name, ...Object.keys(own.peerDependencies)];

// A fresh garden installed from the tarballs, with the real npm (before any fake).
function buildGarden({plant = false} = {}) {
  const root = temp('smoke-garden-');
  const deps = {'@cadence-garden/gardener': tarball('gardener')};
  const overrides = {'@cadence-garden/assistant-base': tarball('assistant-base'), '@cadence-garden/gardener': tarball('gardener')};
  if (plant) for (const name of processPackages) deps[name] = tarball(name.split('/')[1]);
  fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({name: 'smoke-garden', private: true, dependencies: deps, overrides}, null, 2) + '\n');
  installPackages(root);
  return root;
}
function installPackages(root) {
  const onWindows = process.platform === 'win32';
  const done = spawnSync(onWindows ? 'npm.cmd' : 'npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts'], {cwd: root, encoding: 'utf8', shell: onWindows, env: plainEnv()});
  if (done.status !== 0) throw Error('The garden could not be installed: ' + (done.stderr || done.stdout).slice(-800));
}

// The environment without credentials and without Cadence settings of the calling session.
const plainEnv = () => Object.fromEntries(Object.entries(process.env).filter(([name]) => !CREDENTIALS.test(name) && !name.startsWith('CADENCE_')));

// Puts the refusing programs in front of PATH. calls() lists what was tried: [[program, words], ...].
function guardedPrograms() {
  const home = temp('smoke-programs-'), notes = path.join(home, 'calls.txt');
  fs.writeFileSync(notes, '');
  const command = [process.execPath, path.join(__dirname, 'fake-program.cjs')].map(p => JSON.stringify(p.split(path.sep).join('/'))).join(' ');
  for (const program of PROGRAMS) {
    fs.writeFileSync(path.join(home, program), '#!/bin/sh\n' + command + ' ' + program + ' "$@"\n');
    fs.chmodSync(path.join(home, program), 0o755);
    fs.writeFileSync(path.join(home, program + '.cmd'), '@echo off\r\n' + command + ' ' + program + ' %*\r\n');
  }
  const env = {...plainEnv(), SMOKE_CALLS: notes};
  for (const name of Object.keys(env)) if (/^path$/i.test(name)) env[name] = [home, env[name]].join(path.delimiter);
  return {env, calls: () => fs.readFileSync(notes, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l))};
}

// Every project file except installed dependencies, by sha256.
function snapshot(root) {
  const out = {};
  const walk = dir => {
    for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
      const full = path.join(dir, e.name), rel = path.relative(root, full).split(path.sep).join('/');
      if (rel === 'node_modules' || rel === 'package-lock.json') continue;
      if (e.isDirectory()) walk(full);
      else out[rel] = crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
    }
  };
  walk(root);
  return out;
}
const changed = (before, after) => [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => before[k] !== after[k]).sort();

// Runs the installed Gardener CLI in the garden and parses its one JSON line.
function gardener(root, args, {env = plainEnv(), extra = {}} = {}) {
  const bin = path.join(root, 'node_modules', '@cadence-garden', 'gardener', 'bin', 'cadence-gardener.mjs');
  const r = spawnSync(process.execPath, [bin, ...args], {cwd: root, encoding: 'utf8', env: {...env, ...extra}, windowsHide: true});
  let json = null;
  try { json = JSON.parse(r.stdout.trim().split('\n').pop()); } catch {}
  return {status: r.status, json, stdout: r.stdout, stderr: r.stderr};
}

// Every copy of each @cadence-garden package in the install tree.
function copies(root) {
  const found = {};
  const walk = nm => {
    const scope = path.join(nm, '@cadence-garden');
    if (fs.existsSync(scope)) for (const name of fs.readdirSync(scope)) {
      const dir = path.join(scope, name);
      (found['@cadence-garden/' + name] ??= []).push(JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).version);
      if (fs.existsSync(path.join(dir, 'node_modules'))) walk(path.join(dir, 'node_modules'));
    }
  };
  walk(path.join(root, 'node_modules'));
  return found;
}

module.exports = {skip, processPackages, buildGarden, guardedPrograms, snapshot, changed, gardener, copies};
