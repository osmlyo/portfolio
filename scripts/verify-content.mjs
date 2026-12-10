import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PROFILE_PATH = path.join(ROOT, "content", "source", "profile.json");

function findTodos(value, trail = "") {
  const hits = [];
  if (typeof value === "string") {
    if (value.includes("TODO(content)")) {
      hits.push(`${trail || "root"}: ${value}`);
    }
    return hits;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      hits.push(...findTodos(item, `${trail}[${index}]`));
    });
    return hits;
  }
  if (value && typeof value === "object") {
    for (const [key, val] of Object.entries(value)) {
      const nextTrail = trail ? `${trail}.${key}` : key;
      hits.push(...findTodos(val, nextTrail));
    }
  }
  return hits;
}

function main() {
  if (!fs.existsSync(PROFILE_PATH)) {
    console.error(`Missing profile file at ${PROFILE_PATH}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(PROFILE_PATH, "utf8");
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    console.error("Invalid JSON in profile.json:", err);
    process.exit(1);
  }

  const requiredKeys = [
    "name",
    "headline",
    "location",
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "certifications",
    "languages",
    "links",
    "achievements",
    "testimonials",
  ];

  const missingKeys = requiredKeys.filter((k) => !(k in parsed));
  if (missingKeys.length > 0) {
    console.error("Missing required profile keys:", missingKeys.join(", "));
    process.exit(1);
  }

  const todos = findTodos(parsed);
  const strict = process.argv.includes("--strict");

  console.log(`Profile verified: ${parsed.name} (${parsed.location})`);
  console.log(
    `Counts -> education: ${parsed.education.length}, skills: ${parsed.skills.length}, projects: ${parsed.projects.length}, experience: ${parsed.experience.length}, links: ${parsed.links.length}`,
  );

  if (todos.length > 0) {
    console.warn(`\nFound ${todos.length} TODO(content) placeholder(s):`);
    todos.forEach((t) => console.warn(`  - ${t}`));
    if (strict) {
      console.error("\nStrict mode failed: resolve all TODO(content) items before release.");
      process.exit(1);
    }
  } else {
    console.log("No TODO(content) placeholders found.");
  }
}

main();
