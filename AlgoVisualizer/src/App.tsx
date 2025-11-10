import { useState } from 'react';
import { BarChart3, Search, GitBranch } from 'lucide-react';
import SortingVisualizer from './components/SortingVisualizer';
import SearchingVisualizer from './components/SearchingVisualizer';
import PathfindingVisualizer from './components/PathfindingVisualizer';

type Tab = 'sorting' | 'searching' | 'pathfinding';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('sorting');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-screen-2xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Algorithm Visualizer</h1>
          <p className="text-sm text-gray-600 mt-1">
            Interactive visualization of sorting, searching, and pathfinding algorithms
          </p>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('sorting')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors relative ${
                activeTab === 'sorting'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Sorting Algorithms
              {activeTab === 'sorting' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('searching')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors relative ${
                activeTab === 'searching'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Search className="w-5 h-5" />
              Searching Algorithms
              {activeTab === 'searching' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('pathfinding')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors relative ${
                activeTab === 'pathfinding'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <GitBranch className="w-5 h-5" />
              Pathfinding Algorithms
              {activeTab === 'pathfinding' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-screen-2xl mx-auto px-6 py-6 h-[calc(100vh-180px)]">
        {activeTab === 'sorting' && <SortingVisualizer />}
        {activeTab === 'searching' && <SearchingVisualizer />}
        {activeTab === 'pathfinding' && <PathfindingVisualizer />}
      </main>
    </div>
  );
}

export default App;
