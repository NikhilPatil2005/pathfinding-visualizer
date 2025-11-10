import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Eraser, Info, Plus, Minus } from 'lucide-react';
import { PathfindingAlgorithm, Node, Edge, Graph, PathStep } from '../types';
import { dijkstra, astar, bfs, dfs } from '../algorithms/pathfinding';
import AlgorithmModal from './AlgorithmModal';
import { algorithmDatabase } from '../data/algorithmInfo';

export default function PathfindingVisualizer() {
  const [graph, setGraph] = useState<Graph>({ nodes: [], edges: [] });
  const [isRunning, setIsRunning] = useState(false);
  const [algorithmSpeeds, setAlgorithmSpeeds] = useState<Record<PathfindingAlgorithm, number>>({
    dijkstra: 50,
    astar: 30,
    bfs: 20,
    dfs: 100,
  });
  const [algorithm, setAlgorithm] = useState<PathfindingAlgorithm>('dijkstra');
  const [currentStep, setCurrentStep] = useState<PathStep | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<'add-node' | 'add-edge' | 'delete' | 'set-start' | 'set-end'>('add-node');
  const [dragging, setDragging] = useState<Node | null>(null);
  const [edgeStart, setEdgeStart] = useState<Node | null>(null);
  const [weightedEdges, setWeightedEdges] = useState(false);
  const [nodeCounter, setNodeCounter] = useState(1);
  const [canvasWidth, setCanvasWidth] = useState(1200);
  const [canvasHeight, setCanvasHeight] = useState(800);
  const [isMinimized, setIsMinimized] = useState(false);
  const [scale, setScale] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // Cancel any running algorithm when switching algorithms
    if (isRunning) {
      setIsRunning(false);
    }
    initializeGraph();
  }, [algorithm]);

  const initializeGraph = () => {
    let initialNodes: Node[] = [];
    let initialEdges: Edge[] = [];

    switch (algorithm) {
      case 'dijkstra':
        initialNodes = [
          { id: 'A', x: 200, y: 200, isStart: true },
          { id: 'B', x: 500, y: 200 },
          { id: 'C', x: 350, y: 350 },
          { id: 'D', x: 650, y: 350 },
          { id: 'E', x: 350, y: 500, isEnd: true },
        ];
        initialEdges = [
          { from: 'A', to: 'B', weight: 4 },
          { from: 'A', to: 'C', weight: 2 },
          { from: 'B', to: 'C', weight: 1 },
          { from: 'B', to: 'D', weight: 5 },
          { from: 'C', to: 'D', weight: 8 },
          { from: 'C', to: 'E', weight: 10 },
          { from: 'D', to: 'E', weight: 2 },
        ];
        break;

      case 'astar':
        initialNodes = [
          { id: 'S', x: 150, y: 150, isStart: true },
          { id: 'A', x: 300, y: 150 },
          { id: 'B', x: 450, y: 150 },
          { id: 'C', x: 300, y: 300 },
          { id: 'D', x: 450, y: 300 },
          { id: 'E', x: 600, y: 300 },
          { id: 'G', x: 600, y: 450, isEnd: true },
        ];
        initialEdges = [
          { from: 'S', to: 'A', weight: 1 },
          { from: 'S', to: 'C', weight: 4 },
          { from: 'A', to: 'B', weight: 2 },
          { from: 'A', to: 'C', weight: 2 },
          { from: 'B', to: 'D', weight: 3 },
          { from: 'C', to: 'D', weight: 1 },
          { from: 'C', to: 'E', weight: 5 },
          { from: 'D', to: 'E', weight: 2 },
          { from: 'D', to: 'G', weight: 3 },
          { from: 'E', to: 'G', weight: 2 },
        ];
        break;

      case 'bfs':
        initialNodes = [
          { id: '1', x: 200, y: 200, isStart: true },
          { id: '2', x: 400, y: 200 },
          { id: '3', x: 600, y: 200 },
          { id: '4', x: 200, y: 400 },
          { id: '5', x: 400, y: 400 },
          { id: '6', x: 600, y: 400 },
          { id: '7', x: 400, y: 600, isEnd: true },
        ];
        initialEdges = [
          { from: '1', to: '2', weight: 1 },
          { from: '1', to: '4', weight: 1 },
          { from: '2', to: '3', weight: 1 },
          { from: '2', to: '5', weight: 1 },
          { from: '3', to: '6', weight: 1 },
          { from: '4', to: '5', weight: 1 },
          { from: '4', to: '7', weight: 1 },
          { from: '5', to: '6', weight: 1 },
          { from: '5', to: '7', weight: 1 },
          { from: '6', to: '7', weight: 1 },
        ];
        break;

      case 'dfs':
        initialNodes = [
          { id: 'A', x: 250, y: 150, isStart: true },
          { id: 'B', x: 150, y: 300 },
          { id: 'C', x: 350, y: 300 },
          { id: 'D', x: 100, y: 450 },
          { id: 'E', x: 200, y: 450 },
          { id: 'F', x: 300, y: 450 },
          { id: 'G', x: 400, y: 450 },
          { id: 'H', x: 250, y: 600, isEnd: true },
        ];
        initialEdges = [
          { from: 'A', to: 'B', weight: 1 },
          { from: 'A', to: 'C', weight: 1 },
          { from: 'B', to: 'D', weight: 1 },
          { from: 'B', to: 'E', weight: 1 },
          { from: 'C', to: 'F', weight: 1 },
          { from: 'C', to: 'G', weight: 1 },
          { from: 'D', to: 'H', weight: 1 },
          { from: 'E', to: 'H', weight: 1 },
          { from: 'F', to: 'H', weight: 1 },
          { from: 'G', to: 'H', weight: 1 },
        ];
        break;

      default:
        initialNodes = [
          { id: 'A', x: 200, y: 200, isStart: true },
          { id: 'B', x: 500, y: 200 },
          { id: 'C', x: 350, y: 350 },
          { id: 'D', x: 650, y: 350 },
          { id: 'E', x: 350, y: 500, isEnd: true },
        ];
        initialEdges = [
          { from: 'A', to: 'B', weight: 4 },
          { from: 'A', to: 'C', weight: 2 },
          { from: 'B', to: 'C', weight: 1 },
          { from: 'B', to: 'D', weight: 5 },
          { from: 'C', to: 'D', weight: 8 },
          { from: 'C', to: 'E', weight: 10 },
          { from: 'D', to: 'E', weight: 2 },
        ];
    }

    setGraph({ nodes: initialNodes, edges: initialEdges });
    setNodeCounter(initialNodes.length + 1);
    setCurrentStep(null);
  };

  const handleSvgClick = (event: React.MouseEvent<SVGSVGElement>) => {
    if (isRunning) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (mode === 'add-node') {
      const nodeId = String.fromCharCode(65 + nodeCounter - 1); // A, B, C, etc.
      const newNode: Node = {
        id: nodeId,
        x,
        y,
      };
      setGraph(prev => ({ ...prev, nodes: [...prev.nodes, newNode] }));
      setNodeCounter(prev => prev + 1);
    }
  };

  const handleNodeClick = (node: Node) => {
    if (isRunning) return;

    if (mode === 'set-start') {
      setGraph(prev => ({
        ...prev,
        nodes: prev.nodes.map(n => ({ ...n, isStart: n.id === node.id }))
      }));
    } else if (mode === 'set-end') {
      setGraph(prev => ({
        ...prev,
        nodes: prev.nodes.map(n => ({ ...n, isEnd: n.id === node.id }))
      }));
    } else if (mode === 'delete') {
      setGraph(prev => ({
        nodes: prev.nodes.filter(n => n.id !== node.id),
        edges: prev.edges.filter(e => e.from !== node.id && e.to !== node.id)
      }));
    } else if (mode === 'add-edge') {
      if (!edgeStart) {
        setEdgeStart(node);
      } else if (edgeStart.id !== node.id) {
        const weight = weightedEdges ? 1 : 1; // Default weight, could be made configurable
        const newEdge: Edge = { from: edgeStart.id, to: node.id, weight };
        setGraph(prev => ({ ...prev, edges: [...prev.edges, newEdge] }));
        setEdgeStart(null);
      }
    }
  };

  const clearPath = () => {
    setGraph(prev => ({
      ...prev,
      nodes: prev.nodes.map(node => ({
        ...node,
        isVisited: false,
        distance: undefined,
        fScore: undefined
      }))
    }));
    setCurrentStep(null);
  };

  const clearGraph = () => {
    setGraph({ nodes: [], edges: [] });
    setNodeCounter(1);
    setCurrentStep(null);
  };

  const runAlgorithm = async () => {
    if (isRunning) return; // Prevent multiple simultaneous runs

    clearPath();
    setIsRunning(true);

    const onStep = (step: PathStep) => {
      setCurrentStep(step);
      // Update the graph state with the current step's graph
      setGraph(prevGraph => ({
        ...prevGraph,
        nodes: prevGraph.nodes.map(node => {
          const updatedNode = step.graph.nodes.find(n => n.id === node.id);
          return updatedNode ? { ...node, ...updatedNode } : node;
        })
      }));
    };

    const startNode = graph.nodes.find(n => n.isStart);
    const endNode = graph.nodes.find(n => n.isEnd);

    if (!startNode || !endNode) {
      alert('Please set start and end nodes');
      setIsRunning(false);
      return;
    }

    try {
      const algorithms = {
        dijkstra,
        astar,
        bfs,
        dfs,
      };

      await algorithms[algorithm](graph, startNode, endNode, onStep, algorithmSpeeds[algorithm]);
    } catch (error) {
      console.error('Algorithm execution error:', error);
      alert('An error occurred during algorithm execution');
    } finally {
      setIsRunning(false);
    }
  };

  const getNodeColor = (node: Node) => {
    if (node.isStart) return 'fill-green-600';
    if (node.isEnd) return 'fill-red-600';
    if (currentStep?.visiting?.id === node.id) return 'fill-yellow-500 animate-pulse';
    if (currentStep?.path?.some(p => p.id === node.id)) return 'fill-blue-700';
    if (node.isVisited) return 'fill-blue-400';
    return 'fill-gray-500';
  };

  const getEdgeColor = (edge: Edge) => {
    const path = currentStep?.path;
    if (!path) return 'stroke-gray-500 stroke-2';

    const isInPath = path.some((node, index) => {
      if (index === 0) return false;
      const prevNode = path[index - 1];
      return (edge.from === prevNode.id && edge.to === node.id) ||
             (edge.from === node.id && edge.to === prevNode.id);
    });
    return isInPath ? 'stroke-blue-700 stroke-4' : 'stroke-gray-500 stroke-2';
  };

  const pathfindingAlgorithmKeys: Record<PathfindingAlgorithm, string> = {
    dijkstra: 'dijkstra',
    astar: 'astar',
    bfs: 'bfs',
    dfs: 'dfs',
  };

  return (
    <div className="w-full h-full flex flex-col">
      <AlgorithmModal
        isOpen={showModal}
        algorithm={algorithmDatabase[pathfindingAlgorithmKeys[algorithm]] || null}
        onClose={() => setShowModal(false)}
      />

      <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as PathfindingAlgorithm)}
            disabled={isRunning}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="dijkstra">Dijkstra's Algorithm</option>
            <option value="astar">A* Algorithm</option>
            <option value="bfs">Breadth-First Search</option>
            <option value="dfs">Depth-First Search</option>
          </select>

          <button
            onClick={() => setShowModal(true)}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Info className="w-4 h-4" />
            Details
          </button>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Speed:</span>
            <input
              type="range"
              min="10"
              max="300"
              value={algorithmSpeeds[algorithm]}
              onChange={(e) => setAlgorithmSpeeds(prev => ({ ...prev, [algorithm]: Number(e.target.value) }))}
              disabled={isRunning}
              className="w-32"
            />
            <span className="text-sm font-medium text-gray-700 w-12">{algorithmSpeeds[algorithm]}ms</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Canvas Size:</span>
            <select
              value={`${canvasWidth}x${canvasHeight}`}
              onChange={(e) => {
                const [width, height] = e.target.value.split('x').map(Number);
                setCanvasWidth(width);
                setCanvasHeight(height);
              }}
              disabled={isRunning}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="800x600">800x600</option>
              <option value="900x700">900x700</option>
              <option value="1200x800">1200x800</option>
              <option value="1400x900">1400x900</option>
              <option value="1600x1000">1600x1000</option>
            </select>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setScale(Math.max(0.5, scale - 0.1))}
                disabled={isRunning}
                className="px-2 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                title="Zoom Out"
              >
                −
              </button>
              <span className="text-sm font-medium text-gray-700 w-12 text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={() => setScale(Math.min(2, scale + 0.1))}
                disabled={isRunning}
                className="px-2 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                title="Zoom In"
              >
                +
              </button>
            </div>
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              disabled={isRunning}
              className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title={isMinimized ? "Maximize Canvas" : "Minimize Canvas"}
            >
              {isMinimized ? "+" : "−"}
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setMode('add-node')}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'add-node' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Plus className="w-4 h-4 inline mr-1" />
              Add Node
            </button>
            <button
              onClick={() => setMode('add-edge')}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'add-edge' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Add Edge
            </button>
            <button
              onClick={() => setMode('delete')}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'delete' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Minus className="w-4 h-4 inline mr-1" />
              Delete
            </button>
            <button
              onClick={() => setMode('set-start')}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'set-start' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Set Start
            </button>
            <button
              onClick={() => setMode('set-end')}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'set-end' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Set End
            </button>
          </div>

          <div className="flex gap-2 ml-auto">
            <button
              onClick={runAlgorithm}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Play className="w-4 h-4" />
              Start
            </button>

            <button
              onClick={clearPath}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Clear Path
            </button>

            <button
              onClick={clearGraph}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Eraser className="w-4 h-4" />
              Clear Graph
            </button>
          </div>
        </div>

        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-600 rounded-full"></div>
            <span>Start</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded-full"></div>
            <span>End</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full animate-pulse"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-700 rounded-full"></div>
            <span>Path</span>
          </div>
        </div>
      </div>

      <div className={`flex-1 bg-white rounded-lg shadow-sm p-6 flex items-start justify-start overflow-auto max-w-full ${isMinimized ? 'h-32' : ''}`}>
        <svg
          ref={svgRef}
          width={isMinimized ? 400 : canvasWidth}
          height={isMinimized ? 200 : canvasHeight}
          className="border border-gray-300 bg-gray-50 flex-shrink-0"
          onClick={handleSvgClick}
          style={{ transform: `scale(${isMinimized ? 0.5 : scale})`, transformOrigin: 'top left' }}
        >
          {/* Edges */}
          {graph.edges.map((edge, index) => {
            const fromNode = graph.nodes.find(n => n.id === edge.from);
            const toNode = graph.nodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            return (
              <g key={index}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  className={`${getEdgeColor(edge)} transition-all duration-300 ease-in-out`}
                  strokeWidth="3"
                />
                <text
                  x={(fromNode.x + toNode.x) / 2}
                  y={(fromNode.y + toNode.y) / 2}
                  className="text-sm font-semibold fill-gray-700 select-none transition-all duration-300 ease-in-out"
                  textAnchor="middle"
                  dy="-8"
                >
                  {edge.weight}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {graph.nodes.map((node) => (
            <circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r="25"
              className={`${getNodeColor(node)} stroke-gray-800 stroke-3 cursor-pointer hover:stroke-gray-900 transition-all duration-300 ease-in-out`}
              onClick={() => handleNodeClick(node)}
            />
          ))}

          {/* Node labels */}
          {graph.nodes.map((node) => (
            <text
              key={`label-${node.id}`}
              x={node.x}
              y={node.y + 6}
              className="text-lg font-bold fill-white text-center pointer-events-none select-none"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {node.id}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}
