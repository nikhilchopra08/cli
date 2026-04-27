import Parser from "tree-sitter";
import TS from "tree-sitter-typescript";
import Python from "tree-sitter-python";
import Rust from "tree-sitter-rust";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Chunk, ChunkType, ChunkLevel, SourceFile, UnresolvedRef } from "../types.js";
import { TypeScriptDefinition, LanguageDefinition } from "./languages/typescript.js";
import { PythonDefinition } from "./languages/python.js";
import { getFileFQNPrefix } from "./symbolExtractor.js";

const parsers: Record<string, Parser> = {};

function getParser(language: string): Parser | null {
  if (parsers[language]) return parsers[language];

  const parser = new Parser();
  try {
    switch (language) {
      case "typescript":
        parser.setLanguage(TS.typescript as any);
        break;
      case "tsx":
        parser.setLanguage(TS.tsx as any);
        break;
      case "python":
        parser.setLanguage(Python as any);
        break;
      case "rust":
        parser.setLanguage(Rust as any);
        break;
      default:
        return null;
    }
    parsers[language] = parser;
    return parser;
  } catch (error) {
    console.error(`Failed to load grammar for ${language}:`, error);
    return null;
  }
}

function generateId(filePath: string, fqn: string): string {
  return createHash("md5").update(`${filePath}:${fqn}`).digest("hex");
}

async function genericChunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);
    const id = generateId(file.relativePath, fileFQNPrefix);
    const lines = content.split("\n");

    const chunk: Chunk = {
      id,
      fqn: fileFQNPrefix,
      shortName: path.basename(file.relativePath),
      chunkType: "other",
      chunkLevel: "top_level",
      parentId: null,
      filePath: file.relativePath,
      startLine: 1,
      endLine: lines.length,
      rawText: content,
      docstring: null,
      exported: true,
      language: file.language,
    };

    return { chunks: [chunk], refs: [] };
  } catch (error) {
    console.error(`Warning: Failed to read ${file.relativePath}. Skipping. Error: ${error}`);
    return { chunks: [], refs: [] };
  }
}

export async function chunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  const parser = getParser(file.language);
  
  // If no AST parser, use generic chunker
  if (!parser) {
    return genericChunkFile(file);
  }

  const chunks: Chunk[] = [];
  const refs: UnresolvedRef[] = [];

  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const tree = parser.parse(content);
    const root = tree.rootNode;

    // Use Python definition for python, otherwise default to TypeScript-like behavior for now
    // In a real system, we'd have definitions for all supported AST languages
    const langDef: LanguageDefinition = file.language === "python" ? PythonDefinition : TypeScriptDefinition;
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);

    function processNode(node: Parser.SyntaxNode, parentId: string | null, parentFQN: string) {
      const type = node.type;
      let currentChunk: Chunk | null = null;

      const isContainer = langDef.containerTypes.includes(type);
      const isMember = langDef.memberTypes.includes(type) && parentId !== null;
      const isTopLevel = langDef.topLevelTypes.includes(type) && parentId === null;

      if (isContainer || isMember || isTopLevel) {
        const fqn = langDef.getFQN(node, parentFQN);
        const id = generateId(file.relativePath, fqn);
        const shortName = node.childForFieldName("name")?.text || "anonymous";
        const docstring = langDef.getDocstring(node);
        
        let chunkType: ChunkType = "function";
        if (isContainer) chunkType = "class_container";
        else if (isMember) chunkType = "method";
        else if (type.includes("interface")) chunkType = "interface";
        else if (type.includes("type")) chunkType = "type_definition";
        else if (type.includes("import")) chunkType = "import_block";

        const chunkLevel: ChunkLevel = isMember ? "member" : (isContainer ? "container" : "top_level");

        let rawText = node.text;
        if (isContainer) {
          const extendsClause = node.namedChildren.find(c => c.type === "extends_clause")?.text || "";
          const implementsClause = node.namedChildren.find(c => c.type === "implements_clause")?.text || "";
          const inheritance = [extendsClause, implementsClause].filter(Boolean).join(" ");
          
          const methodsSummary: string[] = [];
          for (const child of node.namedChildren) {
            if (langDef.memberTypes.includes(child.type)) {
              const methodName = child.childForFieldName("name")?.text || "anonymous";
              const methodDoc = langDef.getDocstring(child);
              methodsSummary.push(`- ${methodName}${methodDoc ? `: ${methodDoc}` : ""}`);
            }
          }
          rawText = `Class: ${shortName}\nInheritance: ${inheritance}\nDocstring: ${docstring || "N/A"}\nMethods:\n${methodsSummary.join("\n")}`;
        }

        currentChunk = {
          id, fqn, shortName, chunkType, chunkLevel, parentId,
          filePath: file.relativePath,
          startLine: node.startPosition.row + 1,
          endLine: node.endPosition.row + 1,
          rawText, docstring,
          exported: true, language: file.language,
        };

        chunks.push(currentChunk);

        const nodeRefs = langDef.getReferences(node);
        nodeRefs.forEach(ref => {
          refs.push({ fromChunkId: id, rawReference: ref });
        });
      }

      for (const child of node.namedChildren) {
        processNode(child, currentChunk ? currentChunk.id : parentId, currentChunk ? currentChunk.fqn : parentFQN);
      }
    }

    processNode(root, null, fileFQNPrefix);
  } catch (error) {
    console.error(`Warning: Failed to parse ${file.relativePath}. Skipping. Error: ${error}`);
  }

  return { chunks, refs };
}
