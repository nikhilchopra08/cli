import path from "node:path";
import chalk from "chalk";

const LANGUAGE_MAP: Record<string, string> = {
  ".ts": "typescript",
  ".tsx": "tsx",
  ".js": "javascript",
  ".jsx": "javascript",
  ".py": "python",
  ".rs": "rust",
  ".go": "go",
  ".java": "java",
  ".cpp": "cpp",
  ".c": "c",
  ".rb": "ruby",
  ".php": "php",
  ".md": "markdown",
  ".json": "json",
  ".jsonc": "json",
  ".yml": "yaml",
  ".yaml": "yaml",
  ".toml": "toml",
  ".sql": "sql",
  ".html": "html",
  ".css": "css",
  ".sh": "shell",
  ".txt": "text",
};


/**
 * Detects the language based on file extension or filename.
 * Returns the language identifier or null if unknown.
 */
export function detectLanguage(filePath: string): string | null {
  const fileName = path.basename(filePath).toLowerCase();
  const ext = path.extname(filePath).toLowerCase();

  // Handle files without extensions or specific filenames
  if (fileName === ".env") return "dotenv";
  if (fileName === ".gitignore") return "ignore";
  if (fileName === ".prettierignore") return "ignore";
  if (fileName === ".prettierrc") return "json";
  if (fileName === "package.json") return "json";
  if (fileName === "wrangler.jsonc") return "json";
  if (fileName === "bun.lockb") return "binary";

  const lang = LANGUAGE_MAP[ext];

  if (!lang) {
    // Only warn for non-hidden files if unknown
    if (!fileName.startsWith(".")) {
      process.stderr.write(chalk.yellow(`Warning: Unknown file extension "${ext}" for ${filePath}. Skipping.\n`));
    }
    return null;
  }

  return lang;
}
