import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

/**
 * Computes the MD5 hash of a file's content.
 */
export async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
}
