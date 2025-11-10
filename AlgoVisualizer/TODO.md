# TODO: Update Pathfinding Visualizer to Support Arbitrary Graphs

## Overview
Modify the pathfinding visualizer from a fixed 2D grid to support arbitrary graphs where users can dynamically create nodes and edges.

## Steps to Complete

### 1. Update Type Definitions (src/types/index.ts)
- [x] Add `Node` type: { id: string, x: number, y: number, isStart?: boolean, isEnd?: boolean, isVisited?: boolean, distance?: number, fScore?: number }
- [x] Add `Edge` type: { from: string, to: string, weight: number }
- [x] Add `Graph` type: { nodes: Node[], edges: Edge[] }
- [x] Update `PathStep` to use `Graph` and `Node[]` for path instead of `GridCell[][]`
- [x] Remove or deprecate grid-related types if no longer needed

### 2. Modify Pathfinding Algorithms (src/algorithms/pathfinding.ts)
- [x] Replace grid-based neighbor finding with adjacency list traversal
- [x] Update `dijkstra`, `astar`, `bfs`, `dfs` functions to accept `Graph`, `startNode`, `endNode`
- [x] Add helper functions: `getNeighbors(graph: Graph, node: Node): Node[]`
- [x] Adapt visualization steps to work with nodes and edges
- [x] Ensure algorithms handle weighted edges (for Dijkstra and A*)

### 3. Update Pathfinding Visualizer Component (src/components/PathfindingVisualizer.tsx)
- [x] Replace grid rendering with SVG or Canvas for graph visualization
- [x] Implement node creation: Click on canvas to add nodes
- [x] Implement edge creation: Drag from one node to another to create edges
- [x] Add controls for: Add Node, Add Edge, Delete Node/Edge, Set Start/End, Toggle Weighted Edges
- [x] Update visualization colors: Nodes (visited, current, path), Edges (normal, path)
- [x] Modify algorithm execution to use new graph structure
- [x] Update UI controls (remove grid size, add graph controls)

### 4. Update Algorithm Info Data (src/data/algorithmInfo.ts)
- [x] Minor updates to pseudocode if needed to reflect graph-based implementation (e.g., adjacency list references)

### 5. Testing and Verification
- [x] Test node and edge creation/deletion
- [x] Run each algorithm (Dijkstra, A*, BFS, DFS) on sample graphs
- [x] Verify path visualization and step-by-step animation
- [x] Check edge cases: No path, disconnected graphs, weighted vs unweighted

## Notes
- Assume undirected graphs by default (edges bidirectional).
- Support weighted edges (default weight 1 for unweighted).
- Use mouse interactions for graph editing.
- Maintain existing algorithm selection and speed controls.
