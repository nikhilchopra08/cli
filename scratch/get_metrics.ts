import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('.context-engine/graph.db');

const metrics = {
  totalChunks: db.prepare('SELECT count(*) as count FROM chunks').get().count,
  chunkTypes: db.prepare('SELECT chunk_type, count(*) as count FROM chunks GROUP BY chunk_type').all(),
  totalEdges: db.prepare('SELECT count(*) as count FROM edges').get().count,
  unresolvedRefs: db.prepare('SELECT count(*) as count FROM unresolved_refs').get().count,
  avgLines: db.prepare('SELECT avg(end_line - start_line + 1) as avg FROM chunks').get().avg,
};

console.log(JSON.stringify(metrics, null, 2));
