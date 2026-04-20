import { Database } from "better-sqlite3";
import { Chunk, EdgeType } from "../types.js";

/**
 * Gets dependencies of a chunk up to a certain depth using BFS.
 */
export function getDependencies(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      // Map DB fields to Chunk interface
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get outbound edges
      const dependencies = db.prepare(`
        SELECT to_chunk_id FROM edges 
        WHERE from_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { to_chunk_id: string }[];

      for (const dep of dependencies) {
        if (!visited.has(dep.to_chunk_id)) {
          queue.push({ id: dep.to_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}

/**
 * Gets dependents of a chunk up to a certain depth using BFS.
 */
export function getDependents(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get inbound edges
      const dependents = db.prepare(`
        SELECT from_chunk_id FROM edges 
        WHERE to_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { from_chunk_id: string }[];

      for (const dep of dependents) {
        if (!visited.has(dep.from_chunk_id)) {
          queue.push({ id: dep.from_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}

function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
