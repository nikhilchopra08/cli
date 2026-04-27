export type ChunkType =
  | "function"
  | "class_container"
  | "method"
  | "interface"
  | "type_definition"
  | "import_block"
  | "other";

export type ChunkLevel = "top_level" | "container" | "member";

export type EdgeType = "calls" | "imports" | "extends" | "implements";

export interface Chunk {
  id: string;                  // stable hash of filePath + symbolFQN
  fqn: string;                 // fully qualified name: module.ClassName.methodName
  shortName: string;
  chunkType: ChunkType;
  chunkLevel: ChunkLevel;
  parentId: string | null;     // null for top-level, container chunk ID for methods
  filePath: string;            // relative to project root
  startLine: number;
  endLine: number;
  rawText: string;
  docstring: string | null;
  exported: boolean;
  language: string;
}

export interface Edge {
  fromChunkId: string;
  toChunkId: string;
  edgeType: EdgeType;
}

export interface UnresolvedRef {
  fromChunkId: string;
  rawReference: string;
}

export interface ScoredChunk {
  chunk: Chunk;
  score: number;
  vectorScore: number;
  graphProximity: number;
  gitBoost: number;
  alwaysInclude: boolean;      // true for parent containers of retrieved members
}

export interface SourceFile {
  absolutePath: string;
  relativePath: string;
  language: string;
  hash: string;
}

export interface Manifest {
  files: Record<string, string>; // relativePath -> hash
}

export interface ScoringWeights {
  vector: number;
  graph: number;
  git: number;
}

export interface QueryOptions {
  tokenBudget: number;
  topK: number;
  anchorFile?: string;
  weights: ScoringWeights;
}
