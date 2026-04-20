import "dotenv/config";
import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";
import { Chunk } from "../types.js";

let genAI: GoogleGenerativeAI | null = null;
let model: GenerativeModel | null = null;

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!genAI || !model) {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });
  }
  return { genAI, model };
}

// Exponential backoff helper
async function retryWithBackoff<T>(fn: () => Promise<T>, retries = 3, delay = 2000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.status >= 500)) {
      console.warn(`Gemini API error ${error.status}. Retrying in ${delay / 1000}s...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryWithBackoff(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

// Rate limiter state
let requestTimestamps: number[] = [];

async function rateLimit() {
  const now = Date.now();
  requestTimestamps = requestTimestamps.filter(t => now - t < 60000);

  if (requestTimestamps.length >= 100) {
    const oldest = requestTimestamps[0]!;
    const waitTime = 60000 - (now - oldest);
    if (waitTime > 0) {
      console.log(`Rate limit reached. Sleeping for ${Math.ceil(waitTime / 1000)}s...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    return rateLimit();
  }

  requestTimestamps.push(Date.now());
}

function normalize(vector: number[]): number[] {
  const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (norm === 0) return vector;
  return vector.map(val => val / norm);
}

export async function embedChunks(chunks: Chunk[]): Promise<EmbeddedChunk[]> {
  const { model } = getClient();
  const results: EmbeddedChunk[] = [];
  const batchSize = 100;

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    await rateLimit();

    try {
      const response = await retryWithBackoff(() => model.batchEmbedContents({
        requests: batch.map(chunk => ({
          content: { role: "user", parts: [{ text: chunk.rawText }] },
          taskType: "RETRIEVAL_DOCUMENT" as any,
          title: chunk.fqn,
        })),
      }));

      if (response.embeddings) {
        response.embeddings.forEach((emb, index) => {
          results.push({
            chunkId: batch[index]!.id,
            vector: normalize(emb.values),
          });
        });
      }
    } catch (error) {
      console.error("Embedding batch failed comprehensively:", error);
    }
  }

  return results;
}

export interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}

export async function embedQuery(query: string): Promise<number[]> {
  const { model } = getClient();
  await rateLimit();

  const response = await retryWithBackoff(() => model.embedContent({
    content: { role: "user", parts: [{ text: query }] },
    taskType: "RETRIEVAL_QUERY" as any,
  }));

  return normalize(response.embedding.values);
}
