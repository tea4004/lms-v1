#!/usr/bin/env node
/**
 * Scan SharePoint folders synced via OneDrive shortcuts and regenerate
 * src/data/materials/<courseId>.ts for the LMS catalog.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const configPath = path.join(repoRoot, "materials-import.config.json");
const presetsPath = path.join(repoRoot, "materials-import-presets.json");
const SHAREPOINT_FALLBACK = "https://arhitektzg.sharepoint.com/";

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function loadConfig() {
  if (!fs.existsSync(configPath)) {
    console.error(
      `Missing ${path.relative(repoRoot, configPath)}. Copy materials-import.config.example.json`,
    );
    process.exit(1);
  }
  return loadJson(configPath);
}

function normalizeName(s) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function resolveOnedriveRoot(config) {
  const envRoot = process.env.ONEDRIVE_ROOT;
  const candidates = [
    envRoot,
    config.onedriveRoot,
    ...(config.onedriveRootCandidates ?? []),
  ].filter(Boolean);

  for (const root of candidates) {
    if (fs.existsSync(root)) return root;
  }
  return null;
}

function listShortcutFolders(root) {
  if (!fs.existsSync(root)) return [];
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
    .map((e) => e.name);
}

function resolveCourseFolder(root, course) {
  if (course.localFolder) {
    const direct = path.join(root, course.localFolder);
    if (fs.existsSync(direct)) return { name: course.localFolder, path: direct };
  }
  const children = listShortcutFolders(root);
  const names = course.shortcutNames ?? [course.localFolder].filter(Boolean);
  const normalizedChildren = new Map(
    children.map((name) => [normalizeName(name), name]),
  );
  for (const alias of names) {
    const match = normalizedChildren.get(normalizeName(alias));
    if (match) {
      return { name: match, path: path.join(root, match) };
    }
  }
  for (const alias of names) {
    const needle = normalizeName(alias);
    const fuzzy = children.find((child) => normalizeName(child).includes(needle));
    if (fuzzy) return { name: fuzzy, path: path.join(root, fuzzy) };
  }
  return null;
}

function walkPdfs(dir, { recursive }) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (recursive) results.push(...walkPdfs(full, { recursive: true }));
    } else if (/\.(pdf|pptx?)$/i.test(entry.name)) {
      results.push(entry.name);
    }
  }
  return results.sort((a, b) => a.localeCompare(b, "hr"));
}

function walkPdfsRecursiveRelative(dir, baseDir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkPdfsRecursiveRelative(full, baseDir));
    } else if (/\.(pdf|pptx?)$/i.test(entry.name)) {
      const rel = path.relative(baseDir, full).split(path.sep).join("/");
      results.push(rel);
    }
  }
  return results.sort((a, b) => a.localeCompare(b, "hr"));
}

function findSubpath(courseDir, localSubpath) {
  const direct = path.join(courseDir, localSubpath);
  if (fs.existsSync(direct)) return direct;
  const parts = localSubpath.split("/");
  const leaf = parts.at(-1);
  if (!leaf) return direct;
  const altNames = [leaf, leaf.replace(/ž/gi, "z").replace(/č/gi, "c").replace(/š/gi, "s")];
  function search(dir, depth) {
    if (depth > 6) return null;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return null;
    }
    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
      if (altNames.some((a) => normalizeName(entry.name) === normalizeName(a))) {
        return path.join(dir, entry.name);
      }
    }
    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
      const found = search(path.join(dir, entry.name), depth + 1);
      if (found) return found;
    }
    return null;
  }
  return search(courseDir, 0) ?? direct;
}

function idFromSlug(slug) {
  return slug
    .replace(/\.pdf$/i, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
}

function weekFromPredavanje(name) {
  const match = name.match(/AKM1_(\d{2})/i) ?? name.match(/_(\d{2})[a-z]?_/i);
  return match ? match[1] : "—";
}

function titleFromPredavanje(name) {
  return name
    .replace(/\.(pdf|pptx?)$/i, "")
    .replace(/^AKM1_\d{2}[a-z]?_/i, "")
    .replace(/_/g, " ")
    .trim();
}

function weekFromVjezba(relPath) {
  const top = relPath.split("/")[0] ?? relPath;
  const match = top.match(/^(\d{2,3})_/);
  return match ? match[1].padStart(2, "0").slice(-2) : "—";
}

function titleFromVjezba(relPath) {
  const file = relPath.split("/").pop() ?? relPath;
  const folder = relPath.includes("/")
    ? relPath.split("/")[0].replace(/^\d+_/, "")
    : "";
  const base = file.replace(/\.(pdf|pptx?)$/i, "").replace(/_/g, " ");
  return folder ? `${folder} · ${base}` : base;
}

function weekFromIspit(relPath) {
  const file = relPath.split("/").pop() ?? relPath;
  const date = file.match(/(\d{4}-\d{2}-\d{2})/);
  if (date) return date[1];
  const num = file.match(/AKM1_(\d{2})_/i);
  return num ? num[1] : "—";
}

function titleFromIspit(relPath) {
  const file = relPath.split("/").pop() ?? relPath;
  const base = file.replace(/^_?/, "").replace(/\.(pdf|pptx?)$/i, "").replace(/_/g, " ");
  if (relPath.includes("rezultata")) return `Rezultati · ${base}`;
  if (/Materijali za ispit/i.test(relPath)) return base.replace(/^AKM1 \d+ /i, "");
  return base;
}

const titleFns = {
  predavanje: (name) => titleFromPredavanje(path.basename(name)),
  vjezba: (name) => titleFromVjezba(name),
  ispit: (name) => titleFromIspit(name),
  filename: (name) =>
    path.basename(name).replace(/\.(pdf|pptx?)$/i, "").replace(/_/g, " "),
};

const weekFns = {
  predavanje: (name) => weekFromPredavanje(path.basename(name)),
  vjezba: (name) => weekFromVjezba(name),
  ispit: (name) => weekFromIspit(name),
  none: () => "—",
};

function prefixForCollection(id) {
  if (id === "predavanja") return "pred";
  if (id === "vjezbe") return "vje";
  if (id === "ispit") return "isp";
  return id.slice(0, 3);
}

function resolveCollectionUrl(course, collection) {
  return (
    collection.sharepointUrl ||
    course.shortcutUrl ||
    SHAREPOINT_FALLBACK
  );
}

function buildMaterial(collection, relOrName, sharepointUrl) {
  const { id, kind, note, titleFrom = "filename", weekFrom = "none" } = collection;
  const titleFn = titleFns[titleFrom] ?? titleFns.filename;
  const weekFn = weekFns[weekFrom] ?? weekFns.none;
  const slug = relOrName.includes("/") ? relOrName : path.basename(relOrName);
  const ext = path.basename(relOrName).match(/\.pptx?$/i) ? "PPT" : "PDF";
  const url = sharepointUrl || SHAREPOINT_FALLBACK;
  return {
    id: `${prefixForCollection(id)}-${idFromSlug(slug)}`,
    collection: id,
    title: titleFn(relOrName),
    week: weekFn(relOrName),
    kind,
    pages: ext,
    note,
    openUrl: url,
  };
}

function tsString(value, indent = 0) {
  const pad = " ".repeat(indent);
  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "boolean" || typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    return `[\n${value.map((item) => `${pad}  ${tsString(item, indent + 2)},`).join("\n")}\n${pad}]`;
  }
  const lines = Object.entries(value).map(([key, val]) => {
    const k = /^[a-zA-Z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
    return `${pad}  ${k}: ${tsString(val, indent + 2)},`;
  });
  return `{\n${lines.join("\n")}\n${pad}}`;
}

function writeCourseModule(courseId, materialFolders, materials) {
  const outDir = path.join(repoRoot, "src/data/materials");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${courseId}.ts`);
  const folders = materialFolders.filter((f) => f.url);
  const body = `// Generated by scripts/import-materials.mjs — do not edit by hand.
// Re-run: npm run import:materials

export const materialFolders = ${tsString(folders)} as const;

export const materials = ${tsString(materials)};
`;
  fs.writeFileSync(outFile, body);
  console.log(`Wrote ${path.relative(repoRoot, outFile)} (${materials.length} materials)`);
}

function scanCollection(courseDir, course, collection) {
  const abs = findSubpath(courseDir, collection.localSubpath);
  const recursive = collection.scan !== "flat";
  if (!fs.existsSync(abs)) {
    console.warn(`  skip ${collection.id}: missing ${collection.localSubpath}`);
    return [];
  }
  let files = recursive
    ? walkPdfsRecursiveRelative(abs, abs)
    : walkPdfs(abs, { recursive: false });
  if (collection.excludePathPattern) {
    const needle = collection.excludePathPattern;
    files = files.filter((f) => !f.includes(needle));
  }
  const folderUrl = resolveCollectionUrl(course, collection);
  return files.map((f) => buildMaterial(collection, f, folderUrl));
}

function mergeCourses(config, presets) {
  if (!config.usePresets) return config.courses ?? [];
  const overrides = new Map((config.courses ?? []).map((c) => [c.courseId, c]));
  return presets.courses.map((preset) => ({
    ...preset,
    ...overrides.get(preset.courseId),
    collections: overrides.get(preset.courseId)?.collections ?? preset.collections,
  }));
}

function discoverMode(root) {
  console.log(`onedriveRoot: ${root}\nFolders:`);
  for (const name of listShortcutFolders(root)) {
    console.log(`  - ${name}`);
  }
}

function main() {
  const config = loadConfig();
  const presets = fs.existsSync(presetsPath) ? loadJson(presetsPath) : { courses: [] };
  const root = resolveOnedriveRoot(config);

  if (process.argv.includes("--discover")) {
    if (!root) {
      console.error("No onedriveRoot found. Install/sync OneDrive or set ONEDRIVE_ROOT.");
      process.exit(1);
    }
    discoverMode(root);
    return;
  }

  if (!root) {
    console.error(
      "No synced OneDrive folder found.\n\n" +
        "1. Install Microsoft OneDrive and sign in with @arhitekt.hr\n" +
        "2. Add SharePoint shortcuts (Dodaj prečac servisu OneDrive)\n" +
        "3. Set onedriveRoot in materials-import.config.json\n\n" +
        `Tried: ${[config.onedriveRoot, ...(config.onedriveRootCandidates ?? [])].filter(Boolean).join(", ") || "(none)"}`,
    );
    process.exit(1);
  }

  console.log(`Using onedriveRoot: ${root}`);
  const courses = mergeCourses(config, presets);
  let imported = 0;

  for (const course of courses) {
    const resolved = resolveCourseFolder(root, course);
    if (!resolved) {
      console.warn(`No shortcut folder for ${course.courseId} — add OneDrive shortcut`);
      continue;
    }
    console.log(`Importing ${course.courseId} ← "${resolved.name}"…`);
    const materialFolders = course.collections.map((c) => ({
      id: c.id,
      label: c.label,
      url: resolveCollectionUrl(course, c),
    }));
    const materials = course.collections.flatMap((c) =>
      scanCollection(resolved.path, course, c),
    );
    if (materials.length === 0) {
      console.warn(`  no files found for ${course.courseId}`);
      continue;
    }
    writeCourseModule(course.courseId, materialFolders, materials);
    imported += 1;
  }

  if (imported === 0) {
    console.warn("\nNo courses imported. Run: npm run import:materials -- --discover");
    process.exit(1);
  }
}

main();