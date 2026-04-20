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
};

/**
 * Detects the language based on file extension.
 * Returns the language identifier or null if unknown.
 */
export function detectLanguage(filePath: string): string | null {
  const ext = path.extname(filePath).toLowerCase();
  const lang = LANGUAGE_MAP[ext];

  if (!lang) {
    process.stderr.write(chalk.yellow(`Warning: Unknown file extension "${ext}" for ${filePath}. Skipping.\n`));
    return null;
  }

  return lang;
}
