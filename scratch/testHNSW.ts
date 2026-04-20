import hnswlib from "hnswlib-node";

try {
  const index = new hnswlib.HierarchicalNSW("ip", 768);
  index.initIndex(100);
  console.log("HNSWlib initialized successfully!");
  
  const v1 = new Array(768).fill(0).map(() => Math.random());
  index.addPoint(v1, 1);
  console.log("Successfully added a test point.");
} catch (e) {
  console.error("HNSWlib failed:", e);
}
