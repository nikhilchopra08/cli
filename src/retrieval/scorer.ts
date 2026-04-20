import { ScoredChunk, ScoringWeights } from "../types.js";

/**
 * Calculates the final score for a chunk based on multiple factors.
 */
export function calculateFinalScore(
  chunk: ScoredChunk,
  weights: ScoringWeights
): number {
  return (
    (chunk.vectorScore * weights.vector) +
    (chunk.graphProximity * weights.graph) +
    (chunk.gitBoost * weights.git)
  );
}
