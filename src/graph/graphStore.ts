import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { Chunk, Edge, UnresolvedRef } from "../types.js";

export class GraphStore {
  private db: Database.Database;

  constructor(dbPath: string = ".context-engine/graph.db") {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    this.db = new Database(dbPath);
    this.init();
  }

  private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS chunks (
        id TEXT PRIMARY KEY,
        fqn TEXT,
        short_name TEXT,
        chunk_type TEXT,
        chunk_level TEXT,
        parent_id TEXT,
        file_path TEXT,
        start_line INTEGER,
        end_line INTEGER,
        raw_text TEXT,
        docstring TEXT,
        exported INTEGER,
        language TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_chunks_file_path ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_parent_id ON chunks(parent_id);

      CREATE TABLE IF NOT EXISTS edges (
        from_chunk_id TEXT NOT NULL,
        to_chunk_id TEXT NOT NULL,
        edge_type TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS unresolved_refs (
        chunk_id TEXT NOT NULL,
        raw_reference TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_file ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_edges_from ON edges(from_chunk_id);
      CREATE INDEX IF NOT EXISTS idx_edges_to ON edges(to_chunk_id);
    `);
  }

  /**
   * Clears all tables.
   */
  public clear() {
    this.db.exec("DELETE FROM chunks; DELETE FROM edges; DELETE FROM unresolved_refs;");
  }

  /**
   * Batch inserts chunks into the database.
   */
  public insertChunks(chunks: Chunk[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO chunks (id, fqn, short_name, chunk_type, chunk_level, parent_id, file_path, start_line, end_line, raw_text, docstring, exported, language)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Chunk[]) => {
      for (const item of items) {
        insert.run(
          item.id,
          item.fqn,
          item.shortName,
          item.chunkType,
          item.chunkLevel,
          item.parentId,
          item.filePath,
          item.startLine,
          item.endLine,
          item.rawText,
          item.docstring,
          item.exported ? 1 : 0,
          item.language
        );
      }
    });

    transaction(chunks);
  }

  /**
   * Batch inserts edges into the database.
   */
  public insertEdges(edges: Edge[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO edges (from_chunk_id, to_chunk_id, edge_type)
      VALUES (?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Edge[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.toChunkId, item.edgeType);
      }
    });

    transaction(edges);
  }

  /**
   * Batch inserts unresolved references into the database.
   */
  public insertUnresolvedRefs(refs: UnresolvedRef[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO unresolved_refs (chunk_id, raw_reference)
      VALUES (?, ?)
    `);

    const transaction = this.db.transaction((items: UnresolvedRef[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.rawReference);
      }
    });

    transaction(refs);
  }

  public getDb(): Database.Database {
    return this.db;
  }
}
