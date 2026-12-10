import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, ".claude", "rules");
const OUT_DIR = path.join(ROOT, ".cursor", "rules");

fs.mkdirSync(OUT_DIR, { recursive: true });

const files = fs.readdirSync(SRC_DIR).filter((f) => f.endsWith(".md")).sort();

for (const file of files) {
  const raw = fs.readFileSync(path.join(SRC_DIR, file), "utf8");
  const titleLine = raw.split(/\r?\n/).find((l) => l.startsWith("# ")) || `# ${file}`;
  const description = titleLine.replace(/^#\s+/, "").trim();
  const mdc = [
    "---",
    `description: "${description.replace(/"/g, '\\"')}"`,
    "globs: **/*",
    "alwaysApply: true",
    "---",
    "",
    raw.trim(),
    "",
  ].join("\n");

  const outName = file.replace(/\.md$/, ".mdc");
  fs.writeFileSync(path.join(OUT_DIR, outName), mdc, "utf8");
}

console.log(`Mirrored ${files.length} rule files from .claude/rules -> .cursor/rules`);
