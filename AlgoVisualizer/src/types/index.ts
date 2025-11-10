export type SortAlgorithm = 'bubble' | 'quick' | 'merge' | 'insertion' | 'selection';
export type SearchAlgorithm = 'linear' | 'binary' | 'jump';
export type PathfindingAlgorithm = 'dijkstra' | 'astar' | 'bfs' | 'dfs';

export interface SortStep {
  array: number[];
  comparing: number[];
  sorted: number[];
  swapped?: number[];
}

export interface SearchStep {
  array: number[];
  checking: number;
  found: boolean;
  searched: number[];
}

export interface Node {
  id: string;
  x: number;
  y: number;
  isStart?: boolean;
  isEnd?: boolean;
  isVisited?: boolean;
  distance?: number;
  fScore?: number;
}

export interface Edge {
  from: string;
  to: string;
  weight: number;
}

export interface Graph {
  nodes: Node[];
  edges: Edge[];
}

export interface PathStep {
  graph: Graph;
  visiting?: Node;
  path?: Node[];
}

// Deprecated: Keeping for backward compatibility if needed
export interface GridCell {
  row: number;
  col: number;
  isWall: boolean;
  isStart: boolean;
  isEnd: boolean;
  isPath: boolean;
  isVisited: boolean;
  distance: number;
  fScore?: number;
}
