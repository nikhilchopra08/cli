export interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}

export const PythonDefinition: LanguageDefinition = {
  name: "python",
  containerTypes: ["class_definition"],
  memberTypes: ["function_definition"], // Inside class, it's a method
  topLevelTypes: [
    "function_definition",
    "import_from_statement",
    "import_statement",
    "expression_statement", // Could be global variables
  ],
  getFQN: (node, parentFQN) => {
    const nameNode = node.childForFieldName("name");
    const name = nameNode ? nameNode.text : "anonymous";
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    // Python docstrings are usually the first string expression in the body
    const body = node.childForFieldName("body");
    if (body) {
      const firstChild = body.child(0);
      if (firstChild && firstChild.type === "expression_statement") {
        const stringNode = firstChild.child(0);
        if (stringNode && stringNode.type === "string") {
          return stringNode.text;
        }
      }
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
