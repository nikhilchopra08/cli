import Database from "better-sqlite3";
import fs from "node:fs/promises";
import { countTokens } from "../utils/tokenCounter.js";

/**
 * Generates the full CODEBASE.md file using all available chunks.
 */
export async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  let content = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    content += `## File: ${filePath}\n\n`;
    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      content += `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      content += "```" + c.language + "\n";
      content += c.raw_text + "\n";
      content += "```\n\n";
    }
  }

  const tokens = countTokens(content);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  await fs.writeFile(outputPath, content, "utf-8");
  return { tokens, mode: mode === "auto" ? "full" : mode };
}
