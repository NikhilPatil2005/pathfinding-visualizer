import { useState, useEffect } from 'react';
import { Play, RotateCcw, Shuffle, Info } from 'lucide-react';
import { SearchAlgorithm, SearchStep } from '../types';
import { linearSearch, binarySearch, jumpSearch } from '../algorithms/searching';
import AlgorithmModal from './AlgorithmModal';
import { algorithmDatabase } from '../data/algorithmInfo';

export default function SearchingVisualizer() {
  const [array, setArray] = useState<number[]>([]);
  const [target, setTarget] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const [algorithmSpeeds, setAlgorithmSpeeds] = useState<Record<SearchAlgorithm, number>>({
    linear: 200,
    binary: 300,
    jump: 250,
  });
  const [speed, setSpeed] = useState(200);
  const [algorithm, setAlgorithm] = useState<SearchAlgorithm>('linear');
  const [currentStep, setCurrentStep] = useState<SearchStep | null>(null);
  const [result, setResult] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [arraySize, setArraySize] = useState(30);
  const [maxValue, setMaxValue] = useState(100);
  const [customArray, setCustomArray] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  useEffect(() => {
    generateArray();
  }, []);

  const generateArray = () => {
    const newArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * maxValue) + 1);
    setArray(newArray);
    setTarget(newArray[Math.floor(Math.random() * newArray.length)]);
    setCurrentStep(null);
    setResult('');
  };

  const handleCustomArray = () => {
    try {
      const values = customArray
        .split(',')
        .map((v) => {
          const num = parseInt(v.trim(), 10);
          if (isNaN(num)) throw new Error('Invalid number');
          return num;
        });
      if (values.length === 0) throw new Error('Empty array');
      setArray(values);
      setTarget(values[0]);
      setCurrentStep(null);
      setResult('');
      setShowCustomInput(false);
      setCustomArray('');
    } catch (error) {
      alert('Please enter valid numbers separated by commas');
    }
  };

  const runAlgorithm = async () => {
    setIsRunning(true);
    setResult('');

    const onStep = (step: SearchStep) => {
      setCurrentStep(step);
    };

    const algorithms = {
      linear: linearSearch,
      binary: binarySearch,
      jump: jumpSearch,
    };

    const index = await algorithms[algorithm](array, target, onStep, algorithmSpeeds[algorithm]);

    if (index !== -1) {
      setResult(`Found at index ${index}`);
    } else {
      setResult('Not found');
    }

    setIsRunning(false);
  };

  const getBarColor = (index: number) => {
    if (!currentStep) return 'bg-blue-500';
    if (currentStep.found && currentStep.checking === index) return 'bg-green-500';
    if (currentStep.checking === index) return 'bg-yellow-500';
    if (currentStep.searched.includes(index)) return 'bg-red-500';
    return 'bg-blue-500';
  };

  const displayArray = currentStep?.array || array;

  const searchAlgorithmKeys: Record<SearchAlgorithm, string> = {
    linear: 'linear',
    binary: 'binary',
    jump: 'jump',
  };

  return (
    <div className="w-full h-full flex flex-col">
      <AlgorithmModal
        isOpen={showModal}
        algorithm={algorithmDatabase[searchAlgorithmKeys[algorithm]] || null}
        onClose={() => setShowModal(false)}
      />

      <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as SearchAlgorithm)}
            disabled={isRunning}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="linear">Linear Search</option>
            <option value="binary">Binary Search</option>
            <option value="jump">Jump Search</option>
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
            <span className="text-sm text-gray-600">Target:</span>
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              disabled={isRunning}
              className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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

          {result && (
            <div className={`px-4 py-2 rounded-lg font-medium ${
              result.includes('Found') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {result}
            </div>
          )}

          <div className="flex gap-2 ml-auto">
            <button
              onClick={runAlgorithm}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Play className="w-4 h-4" />
              Search
            </button>

            <button
              onClick={() => setShowCustomInput(!showCustomInput)}
              disabled={isRunning}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
            >
              Custom Input
            </button>

            <button
              onClick={generateArray}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Shuffle className="w-4 h-4" />
              Shuffle
            </button>

            <button
              onClick={() => {
                setCurrentStep(null);
                setResult('');
              }}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>

        {showCustomInput && (
          <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter array values (comma-separated):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customArray}
                onChange={(e) => setCustomArray(e.target.value)}
                placeholder="e.g., 5, 2, 8, 1, 9"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleCustomArray}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Load
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Array Size:</span>
            <input
              type="range"
              min="10"
              max="50"
              value={arraySize}
              onChange={(e) => {
                setArraySize(Number(e.target.value));
                setCurrentStep(null);
              }}
              disabled={isRunning}
              className="w-32"
            />
            <span className="text-sm font-medium text-gray-700 w-8">{arraySize}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Max Value:</span>
            <input
              type="range"
              min="50"
              max="200"
              value={maxValue}
              onChange={(e) => {
                setMaxValue(Number(e.target.value));
                setCurrentStep(null);
              }}
              disabled={isRunning}
              className="w-32"
            />
            <span className="text-sm font-medium text-gray-700 w-12">{maxValue}</span>
          </div>
        </div>

        <div className="flex gap-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Unchecked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Checking</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Searched</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Found</span>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-lg shadow-sm p-6 flex items-end justify-center gap-2">
        {displayArray.map((value, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div
              className={`${getBarColor(index)} transition-all duration-200 rounded-t flex items-center justify-center relative`}
              style={{
                height: `${value * 3}px`,
                width: '40px',
                minHeight: '30px',
              }}
            >
              <span className="text-sm font-bold text-black bg-white px-1 rounded">
                {value}
              </span>
            </div>
            <span className="text-xs text-gray-500">{index}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
