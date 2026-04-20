import { Chunk } from "../types.js";

export interface SymbolMetadata {
  chunkId: string;
  filePath: string;
}

export class SymbolTable {
  // Global table: FQN -> Metadata
  public globalTable = new Map<string, SymbolMetadata>();
  
  // Per-file table: filePath -> (shortName -> chunkId)
  public perFileTable = new Map<string, Map<string, string>>();

  /**
   * Adds a chunk to the symbol tables.
   */
  public addChunk(chunk: Chunk) {
    // Add to global table
    this.globalTable.set(chunk.fqn, {
      chunkId: chunk.id,
      filePath: chunk.filePath,
    });

    // Add to per-file table
    if (!this.perFileTable.has(chunk.filePath)) {
      this.perFileTable.set(chunk.filePath, new Map<string, string>());
    }
    const fileMap = this.perFileTable.get(chunk.filePath)!;
    fileMap.set(chunk.shortName, chunk.id);
  }

  /**
   * Clears the tables.
   */
  public clear() {
    this.globalTable.clear();
    this.perFileTable.clear();
  }
}
