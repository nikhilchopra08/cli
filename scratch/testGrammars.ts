import Parser from "tree-sitter";
import TS from "tree-sitter-typescript";
import Python from "tree-sitter-python";

console.log("Tree-sitter Parser:", Parser);
console.log("TS grammar keys:", Object.keys(TS));
console.log("Python grammar:", Python ? "Loaded" : "Failed");

const parser = new Parser();
try {
  parser.setLanguage(TS.typescript);
  console.log("Successfully set TS language");
} catch (e) {
  console.error("Failed to set TS language", e);
}
