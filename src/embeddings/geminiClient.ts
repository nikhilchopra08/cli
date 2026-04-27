import { pipeline } from '@xenova/transformers';
import { Chunk } from '../types.js';

let embedder: any = null;

async function getEmbedder() {
  if (!embedder) {
    console.error('Loading local embedding model (all-MiniLM-L6-v2)...');
    embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  }
  return embedder;
}

export interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}

export async function embedChunks(chunks: Chunk[]): Promise<EmbeddedChunk[]> {
  const extractor = await getEmbedder();
  const results: EmbeddedChunk[] = [];

  for (const chunk of chunks) {
    const output = await extractor(chunk.rawText, { pooling: 'mean', normalize: true });
    results.push({
      chunkId: chunk.id,
      vector: Array.from(output.data),
    });
  }

  return results;
}

export async function embedQuery(query: string): Promise<number[]> {
  const extractor = await getEmbedder();
  const output = await extractor(query, { pooling: 'mean', normalize: true });
  return Array.from(output.data);
}
