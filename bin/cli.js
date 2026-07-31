#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const os = require("os");

const SKILL_NAME = "asvs-security-scan";
const silent = process.argv.includes("--silent");

const src = path.join(__dirname, "..", SKILL_NAME, "SKILL.md");
const dest = path.join(os.homedir(), ".claude", "skills", SKILL_NAME);
const destFile = path.join(dest, "SKILL.md");

function log(msg) {
  if (!silent) console.log(msg);
}

function error(msg) {
  console.error(`Error: ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(src)) {
  error(`SKILL.md not found at ${src}`);
}

fs.mkdirSync(dest, { recursive: true });
fs.copyFileSync(src, destFile);

log(`✓ Installed ${SKILL_NAME} to ${destFile}`);
log("Restart Claude Code and run /asvs-security-scan to get started.");
