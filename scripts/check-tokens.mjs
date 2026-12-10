import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIR = path.join(ROOT, "src");
const IGNORED = new Set([
  path.join(ROOT, "src", "styles", "tokens.css"),
  path.join(ROOT, "src", "app", "globals.css"),
  path.join(ROOT, "src", "app", "api", "og", "route.tsx"),
]);

const HEX_REGEX = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (/\.(tsx|ts|css)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];
for (const file of walk(TARGET_DIR)) {
  if (IGNORED.has(file)) continue;
  // Allow Three.js color hex numbers/strings inside three/ scene shaders/lights
  if (file.includes(`${path.sep}three${path.sep}`)) continue;
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (line.includes("token-allow")) return;
    const matches = line.match(HEX_REGEX);
    if (matches) {
      violations.push(`${path.relative(ROOT, file)}:${idx + 1} -> ${matches.join(", ")}`);
    }
  });
}

if (violations.length > 0) {
  console.error("Token check failed! Raw hex colors found outside token files:");
  violations.forEach((v) => console.error(`  - ${v}`));
  process.exit(1);
}

console.log("Token check passed: zero raw hex violations in UI components.");
