import path from "node:path";

/**
 * Generates an FQN prefix for a file based on its relative path.
 * src/auth/service.ts -> src.auth.service
 */
export function getFileFQNPrefix(relativePath: string): string {
  const parts = relativePath.split(path.sep);
  const fileName = parts.pop() || "";
  const baseName = fileName.replace(/\.[^/.]+$/, ""); // Strip extension
  
  const fqnParts = [...parts, baseName].filter(Boolean);
  return fqnParts.join(".");
}

/**
 * Combines parent FQN with current symbol name.
 */
export function buildFQN(name: string, parentFQN: string): string {
  return `${parentFQN}.${name}`;
}
