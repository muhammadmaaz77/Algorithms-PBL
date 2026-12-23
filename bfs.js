// Build an undirected adjacency list from [a, b] pairs: O(V+E)
function buildGraph(edges) {
  const g = new Map();
  for (const [a, b] of edges) {
    if (!g.has(a)) g.set(a, []);
    if (!g.has(b)) g.set(b, []);
    g.get(a).push(b);
    g.get(b).push(a);
  }
  return g;
}
// Breadth-First Search: path with the fewest edges, O(V+E)
function bfs(g, start, goal) {
  if (!g.has(start) || !g.has(goal)) return { path: null, order: [] };
  const queue = [start], parent = new Map([[start, null]]), order = [];
  for (let head = 0; head < queue.length; head++) {   // O(1) dequeue
    const u = queue[head];
    order.push(u);
    if (u === goal) {
      const path = [];
      for (let v = goal; v !== null; v = parent.get(v)) path.push(v);
      return { path: path.reverse(), order };
    }
    for (const v of g.get(u)) {
      if (!parent.has(v)) { parent.set(v, u); queue.push(v); }
    }
  }
  return { path: null, order };
}
if (typeof module !== "undefined") module.exports = { buildGraph, bfs };
