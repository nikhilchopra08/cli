import hnswlib from "hnswlib-node";
import fs from "node:fs/promises";
import path from "node:path";
import { EmbeddedChunk } from "./geminiClient.js";

const DIMENSION = 3072;

export interface VectorMeta {
  labels: Record<number, string>; // label -> chunkId
  chunkIdToLabel: Record<string, number>; // chunkId -> label
  nextLabel: number;
}

export class VectorStore {
  private index: hnswlib.HierarchicalNSW;
  private meta: VectorMeta;
  private indexPath: string;
  private metaPath: string;

  constructor(maxElements: number = 1000000, rootDir: string = ".") {
    this.indexPath = path.join(rootDir, ".context-engine/vectors.bin");
    this.metaPath = path.join(rootDir, ".context-engine/vectors_meta.json");
    
    this.index = new hnswlib.HierarchicalNSW("ip", DIMENSION);
    this.meta = {
      labels: {},
      chunkIdToLabel: {},
      nextLabel: 0,
    };
  }

  /**
   * Initializes the index (either from disk or new).
   */
  public async init() {
    try {
      if (await this.exists(this.indexPath)) {
        await this.index.readIndex(this.indexPath);
        const metaContent = await fs.readFile(this.metaPath, "utf-8");
        this.meta = JSON.parse(metaContent);
      } else {
        this.index.initIndex(1000000);
      }
    } catch (error) {
      console.warn("Failed to load existing index, initializing new one.", error);
      this.index.initIndex(1000000);
    }
  }

  private async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Batch adds vectors to the index.
   */
  public async addChunks(embeddedChunks: EmbeddedChunk[]) {
    for (const ec of embeddedChunks) {
      if (this.meta.chunkIdToLabel[ec.chunkId] !== undefined) {
        const oldLabel = this.meta.chunkIdToLabel[ec.chunkId]!;
        this.index.markDelete(oldLabel);
      }

      const label = this.meta.nextLabel++;
      this.index.addPoint(ec.vector, label);
      
      this.meta.labels[label] = ec.chunkId;
      this.meta.chunkIdToLabel[ec.chunkId] = label;
    }
  }

  public removeChunks(chunkIds: string[]) {
    for (const id of chunkIds) {
      const label = this.meta.chunkIdToLabel[id];
      if (label !== undefined) {
        this.index.markDelete(label);
        delete this.meta.labels[label];
        delete this.meta.chunkIdToLabel[id];
      }
    }
  }

  public async save() {
    const dir = path.dirname(this.indexPath);
    await fs.mkdir(dir, { recursive: true });
    
    await this.index.writeIndex(this.indexPath);
    await fs.writeFile(this.metaPath, JSON.stringify(this.meta, null, 2), "utf-8");
  }

  public search(queryVector: number[], k: number = 10) {
    if (this.meta.nextLabel === 0) {
      return [];
    }
    const results = this.index.searchKnn(queryVector, k);
    return results.neighbors.map((label, i) => ({
      chunkId: this.meta.labels[label],
      score: results.distances[i],
    }));
  }
}
