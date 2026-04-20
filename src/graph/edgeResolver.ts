import { UnresolvedRef, Edge, EdgeType, Chunk } from "../types.js";
import { SymbolTable } from "./symbolTable.js";

export class EdgeResolver {
  constructor(private symbolTable: SymbolTable) {}

  /**
   * Resolves a list of unresolved references into edges.
   */
  public resolveEdges(unresolvedRefs: UnresolvedRef[], allChunks: Chunk[]): Edge[] {
    const edges: Edge[] = [];
    
    // Group chunks by file for faster per-file lookup
    const chunksByFile = new Map<string, Chunk[]>();
    for (const chunk of allChunks) {
      if (!chunksByFile.has(chunk.filePath)) chunksByFile.set(chunk.filePath, []);
      chunksByFile.get(chunk.filePath)!.push(chunk);
    }

    // Prepare a mapping of short names to list of chunk IDs globally
    const globalShortNameMap = new Map<string, string[]>();
    for (const [fqn, meta] of this.symbolTable.globalTable) {
      const shortName = fqn.split(".").pop()!;
      if (!globalShortNameMap.has(shortName)) globalShortNameMap.set(shortName, []);
      globalShortNameMap.get(shortName)!.push(meta.chunkId);
    }

    for (const ref of unresolvedRefs) {
      const fromChunk = allChunks.find(c => c.id === ref.fromChunkId);
      if (!fromChunk) continue;

      const targetId = this.resolveRef(ref, fromChunk, globalShortNameMap);
      if (targetId) {
        edges.push({
          fromChunkId: ref.fromChunkId,
          toChunkId: targetId,
          edgeType: "calls", // Default for now
        });
      }
    }

    return edges;
  }

  private resolveRef(ref: UnresolvedRef, fromChunk: Chunk, globalShortNameMap: Map<string, string[]>): string | null {
    const raw = ref.rawReference;

    // 1. Imports (Placeholder: for now we skip complex import resolution)
    
    // 2. Per-file symbol table (internal short name match)
    const fileMap = this.symbolTable.perFileTable.get(fromChunk.filePath);
    if (fileMap && fileMap.has(raw)) {
      return fileMap.get(raw)!;
    }

    // 3. Global symbol table (direct FQN match)
    const globalMeta = this.symbolTable.globalTable.get(raw);
    if (globalMeta) {
      return globalMeta.chunkId;
    }

    // 4. Globally unique short name match
    const matches = globalShortNameMap.get(raw);
    if (matches && matches.length === 1) {
      return matches[0]!;
    }

    return null;
  }
}
