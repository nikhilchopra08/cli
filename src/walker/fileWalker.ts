import path from "node:path";
import fs from "node:fs/promises";
import fg from "fast-glob";
import ignore from "ignore";
import { SourceFile, Manifest } from "../types.js";
import { detectLanguage } from "./languageDetector.js";
import { computeHash } from "../utils/hasher.js";

const DEFAULT_IGNORE = [
  "**/.git/**",
  "**/node_modules/**",
  "**/.next/**",
  "**/.vercel/**",
  "**/.turbo/**",
  "**/dist/**",
  "**/build/**",
  "**/out/**",
  "**/coverage/**",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lock",
  "bun.lockb",
  "**/*.lock",
  "**/*.bin",
  "**/*.exe",
  "**/*.dll",
  "**/*.so",
  "**/*.dylib",
  "**/*.pyc",
  "**/*.png",
  "**/*.jpg",
  "**/*.jpeg",
  "**/*.gif",
  "**/*.svg",
  "**/*.ico",
  "**/*.woff",
  "**/*.woff2",
  "**/*.ttf",
  "**/*.eot",
  "CODEBASE.md",
  "CODEBASE_FULL.md",
  "*-context.md",
  "package.json",
  ".env",
  ".context-engine.json",
];

const MANIFEST_PATH = ".context-engine/manifest.json";

/**
 * Loads the manifest from .context-engine/manifest.json
 */
export async function loadManifest(rootDir: string): Promise<Manifest> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return JSON.parse(content) as Manifest;
  } catch (error) {
    return { files: {} };
  }
}

/**
 * Saves the manifest to .context-engine/manifest.json
 */
export async function saveManifest(rootDir: string, manifest: Manifest): Promise<void> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  const dir = path.dirname(fullPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(fullPath, JSON.stringify(manifest, null, 2), "utf-8");
}

/**
 * Walks the project directory and returns files that are new or changed.
 */
export async function walkProject(rootDir: string): Promise<SourceFile[]> {
  const ig = ignore().add(DEFAULT_IGNORE);
  
  // Load .contextignore if present
  try {
    const contextIgnorePath = path.join(rootDir, ".contextignore");
    const contextIgnoreContent = await fs.readFile(contextIgnorePath, "utf-8");
    ig.add(contextIgnoreContent);
  } catch (error) {
    // .contextignore not found, ignore
  }

  // Find all files
  const entries = await fg("**/*", {
    cwd: rootDir,
    absolute: true,
    dot: true,
  });

  const manifest = await loadManifest(rootDir);
  const sourceFiles: SourceFile[] = [];

  for (const absolutePath of entries) {
    const relativePath = path.relative(rootDir, absolutePath);
    
    // Skip ignored files
    if (ig.ignores(relativePath)) {
      continue;
    }

    // Detect language
    const language = detectLanguage(absolutePath);
    if (!language) {
      continue;
    }

    // Check hash
    const hash = await computeHash(absolutePath);
    const oldHash = manifest.files[relativePath];

    if (!oldHash || oldHash !== hash) {
      sourceFiles.push({
        absolutePath,
        relativePath,
        language,
        hash,
      });
    }
  }

  return sourceFiles;
}
