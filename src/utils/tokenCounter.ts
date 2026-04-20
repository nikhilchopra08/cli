import { get_encoding } from "tiktoken";

const encoding = get_encoding("cl100k_base");

/**
 * Counts the number of tokens in a string.
 */
export function countTokens(text: string): number {
  return encoding.encode(text).length;
}
