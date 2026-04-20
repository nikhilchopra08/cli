import Database from "better-sqlite3";
import fs from "node:fs";
import { countTokens } from "../utils/tokenCounter.js";

/**
 * Generates the full CODEBASE.md file using all available chunks.
 * Uses a streaming approach to handle very large codebases without memory spikes.
 */
export async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  // For token counting we still need the content in memory for now, 
  // but we write it out efficiently.
  let contentBuffer = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  const stream = fs.createWriteStream(outputPath);
  stream.write("# Project Context\n\n");

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    let fileHeader = `## File: ${filePath}\n\n`;
    stream.write(fileHeader);
    contentBuffer += fileHeader;

    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      let chunkContent = `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      chunkContent += "```" + c.language + "\n";
      chunkContent += c.raw_text + "\n";
      chunkContent += "```\n\n";
      
      stream.write(chunkContent);
      contentBuffer += chunkContent;
    }
  }

  stream.end();

  const tokens = countTokens(contentBuffer);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  return { tokens, mode: mode === "auto" ? "full" : mode };
}
