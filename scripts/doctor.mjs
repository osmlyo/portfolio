import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function checkCmd(label, cmd) {
  try {
    const out = execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
    console.log(`[OK]   ${label}: ${out.split(/\r?\n/)[0]}`);
    return true;
  } catch {
    console.log(`[WARN] ${label}: not found or unavailable`);
    return false;
  }
}

console.log("=== Nurten Portfolio · Environment Doctor ===\n");
checkCmd("Node.js", "node -v");
checkCmd("pnpm", "pnpm -v");
checkCmd("Git", "git --version");
checkCmd("uvx (optional for fetch MCP)", "uvx --version");

const requiredPaths = [
  "CLAUDE.md",
  "AGENTS.md",
  ".mcp.json",
  ".claude/settings.json",
  "design/tokens.json",
  "content/source/profile.json",
  "docs/ROADMAP.md",
];

console.log("\n--- Required Files ---");
let missing = 0;
for (const rel of requiredPaths) {
  const ok = fs.existsSync(path.join(ROOT, rel));
  console.log(`${ok ? "[OK]  " : "[MISS]"} ${rel}`);
  if (!ok) missing++;
}

const mcpPath = path.join(ROOT, ".mcp.json");
if (fs.existsSync(mcpPath)) {
  const mcp = JSON.parse(fs.readFileSync(mcpPath, "utf8"));
  const servers = Object.keys(mcp.mcpServers || {});
  console.log(`\n--- Configured MCP Servers (${servers.length}) ---`);
  console.log(servers.join(", "));
}

if (missing > 0) {
  console.error(`\nDoctor found ${missing} missing required file(s).`);
  process.exit(1);
}
console.log("\nDoctor check completed.");
