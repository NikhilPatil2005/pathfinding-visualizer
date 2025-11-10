// Added detailed comments for clarity
import { Node, Edge, Graph, PathStep } from '../types';

// Retrieves all neighboring nodes connected to a given node
const getNeighbors = (graph: Graph, node: Node): Node[] => {
  const neighbors: Node[] = [];

  // Find edges where the currentedge.from === node.id || edge.to === node.id);
 node is either the source or destination
  const nodeEdges = graph.edges.filter(edge => 
  for (const edge of nodeEdges) {
    // Determine the neighboring node's ID by checking where the current node matches
    const neighborId = edge.from === node.id ? edge.to : edge.from;

    // Find the actual node object for the neighbor
    const neighbor = graph.nodes.find(n => n.id === neighborId);
    if (neighbor) {
      neighbors.push(neighbor);
    }
  }

  return neighbors;
};

// Fetches the weight of the edge connecting two nodes
const getEdgeWeight = (graph: Graph, from: Node, to: Node): number => {
  const edge = graph.edges.find(e =>
    (e.from === from.id && e.to === to.id) || (e.from === to.id && e.to === from.id)
  );
  return edge ? edge.weight : Infinity;
};

// Reconstructs a path by backtracking through the 'cameFrom' map
const reconstructPath = (cameFrom: Map<string, Node>, current: Node): Node[] => {
  const path: Node[] = [current];
  let currentKey = current.id;

  // Continue backtracking until no parent exists
  while (cameFrom.has(currentKey)) {
    const node = cameFrom.get(currentKey)!;
    path.unshift(node); // Insert at beginning to maintain correct order
    currentKey = node.id;
  }

  return path;
};

// -------------------------- DIJKSTRA ALGORITHM --------------------------
export const dijkstra = async (
  graph: Graph,
  start: Node,
  end: Node,
  onStep: (step: PathStep) => void,
  speed: number
): Promise<void> => {

  // Create a working copy of the graph so original is not modified
  const graphCopy: Graph = {
    nodes: graph.nodes.map(node => ({ ...node, distance: Infinity, isVisited: false })),
    edges: [...graph.edges]
  };

  // Initialize the start node distance
  const startNode = graphCopy.nodes.find(n => n.id === start.id)!;
  startNode.distance = 0;

  const unvisited: Node[] = [...graphCopy.nodes]; // Acts as a priority queue
  const cameFrom = new Map<string, Node>();

  while (unvisited.length > 0) {
    // Sort unvisited nodes by shortest known distance
    unvisited.sort((a, b) => (a.distance || Infinity) - (b.distance || Infinity));
    const current = unvisited.shift()!; // Pop smallest

    // If the smallest distance is Infinity, remaining nodes are unreachable
    if (current.distance === Infinity) break;

    current.isVisited = true;
    onStep({ graph: graphCopy, visiting: current }); // Visual update callback
    await new Promise(resolve => setTimeout(resolve, speed));

    // If we have reached the target node, reconstruct the path
    if (current.id === end.id) {
      const path = reconstructPath(cameFrom, current);
      onStep({ graph: graphCopy, path });
      return;
    }

    // Explore all neighbors
    const neighbors = getNeighbors(graphCopy, current);

    for (const neighbor of neighbors) {
      if (neighbor.isVisited) continue; // Skip if already visited

      const weight = getEdgeWeight(graphCopy, current, neighbor);
      const newDistance = (current.distance || 0) + weight;

      // Update neighbor distance if shorter path is found
      if (newDistance < (neighbor.distance || Infinity)) {
        neighbor.distance = newDistance;
        cameFrom.set(neighbor.id, current);
      }
    }
  }
};

// -------------------------- A* ALGORITHM --------------------------
export const astar = async (
  graph: Graph,
  start: Node,
  end: Node,
  onStep: (step: PathStep) => void,
  speed: number
): Promise<void> => {

  // Copy graph and initialize A* properties
  const graphCopy: Graph = {
    nodes: graph.nodes.map(node => ({
      ...node,
      distance: Infinity, // gScore
      fScore: Infinity,   // gScore + heuristic
      isVisited: false
    })),
    edges: [...graph.edges]
  };

  // Manhattan distance heuristic
  const heuristic = (a: Node, b: Node) => {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  };

  const startNode = graphCopy.nodes.find(n => n.id === start.id);
  if (!startNode) return;

  startNode.distance = 0;
  startNode.fScore = heuristic(startNode, end);

  const openSet: Node[] = [startNode]; // Priority queue
  const cameFrom = new Map<string, Node>();

  while (openSet.length > 0) {
    // Sort by lowest fScore
    openSet.sort((a, b) => (a.fScore || Infinity) - (b.fScore || Infinity));
    const current = openSet.shift()!;
    if (!current) break;

    if (current.isVisited) continue;
    current.isVisited = true;

    onStep({ graph: graphCopy, visiting: current });
    await new Promise(resolve => setTimeout(resolve, speed));

    if (current.id === end.id) {
      const path = reconstructPath(cameFrom, current);
      onStep({ graph: graphCopy, path });
      return;
    }

    const neighbors = getNeighbors(graphCopy, current);

    for (const neighbor of neighbors) {
      if (neighbor.isVisited) continue;

      const weight = getEdgeWeight(graphCopy, current, neighbor);
      const tentativeGScore = (current.distance || 0) + weight;

      // Update if better gScore found
      if (tentativeGScore < (neighbor.distance || Infinity)) {
        cameFrom.set(neighbor.id, current);
        neighbor.distance = tentativeGScore;
        neighbor.fScore = tentativeGScore + heuristic(neighbor, end);

        // Add to openSet if not already present
        if (!openSet.some(n => n.id === neighbor.id)) {
          openSet.push(neighbor);
        }
      }
    }
  }
};

// -------------------------- BFS ALGORITHM --------------------------
export const bfs = async (
  graph: Graph,
  start: Node,
  end: Node,
  onStep: (step: PathStep) => void,
  speed: number
): Promise<void> => {

  const graphCopy: Graph = {
    nodes: graph.nodes.map(node => ({ ...node, isVisited: false })),
    edges: [...graph.edges]
  };

  const startNode = graphCopy.nodes.find(n => n.id === start.id)!;
  const queue: Node[] = [startNode];
  const cameFrom = new Map<string, Node>();

  startNode.isVisited = true;

  while (queue.length > 0) {
    const current = queue.shift()!;

    onStep({ graph: graphCopy, visiting: current });
    await new Promise(resolve => setTimeout(resolve, speed));

    if (current.id === end.id) {
      const path = reconstructPath(cameFrom, current);
      onStep({ graph: graphCopy, path });
      return;
    }

    const neighbors = getNeighbors(graphCopy, current);

    for (const neighbor of neighbors) {
      if (!neighbor.isVisited) {
        neighbor.isVisited = true;
        cameFrom.set(neighbor.id, current);
        queue.push(neighbor);
      }
    }
  }
};

// -------------------------- DFS ALGORITHM --------------------------
export const dfs = async (
  graph: Graph,
  start: Node,
  end: Node,
  onStep: (step: PathStep) => void,
  speed: number
): Promise<void> => {

  const graphCopy: Graph = {
    nodes: graph.nodes.map(node => ({ ...node, isVisited: false })),
    edges: [...graph.edges]
  };

  const startNode = graphCopy.nodes.find(n => n.id === start.id)!;
  const stack: Node[] = [startNode];
  const cameFrom = new Map<string, Node>();

  startNode.isVisited = true;

  while (stack.length > 0) {
    const current = stack.pop()!;

    onStep({ graph: graphCopy, visiting: current });
    await new Promise(resolve => setTimeout(resolve, speed));

    if (current.id === end.id) {
      const path = reconstructPath(cameFrom, current);
      onStep({ graph: graphCopy, path });
      return;
    }

    const neighbors = getNeighbors(graphCopy, current);

    for (const neighbor of neighbors) {
      if (!neighbor.isVisited) {
        neighbor.isVisited = true;
        cameFrom.set(neighbor.id, current);
        stack.push(neighbor);
      }
    }
  }
};
