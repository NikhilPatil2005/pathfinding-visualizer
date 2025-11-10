import { useState, useEffect } from 'react';
import { Play, RotateCcw, Shuffle, Info } from 'lucide-react';
import { SortAlgorithm, SortStep } from '../types';
import { bubbleSort, quickSort, mergeSort, insertionSort, selectionSort } from '../algorithms/sorting';
import AlgorithmModal from './AlgorithmModal';
import { algorithmDatabase } from '../data/algorithmInfo';

export default function SortingVisualizer() {
  const [array, setArray] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [algorithmSpeeds, setAlgorithmSpeeds] = useState<Record<SortAlgorithm, number>>({
    bubble: 100,
    quick: 50,
    merge: 75,
    insertion: 100,
    selection: 100,
  });
  const [speed, setSpeed] = useState(50);
  const [algorithm, setAlgorithm] = useState<SortAlgorithm>('bubble');
  const [currentStep, setCurrentStep] = useState<SortStep | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [arraySize, setArraySize] = useState(50);
  const [maxValue, setMaxValue] = useState(400);
  const [customArray, setCustomArray] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  useEffect(() => {
    generateArray();
  }, []);

  const generateArray = () => {
    const newArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * maxValue) + 10);
    setArray(newArray);
    setCurrentStep(null);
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
      setCurrentStep(null);
      setShowCustomInput(false);
      setCustomArray('');
    } catch (error) {
      alert('Please enter valid numbers separated by commas');
    }
  };

  const runAlgorithm = async () => {
    setIsRunning(true);

    const onStep = (step: SortStep) => {
      setCurrentStep(step);
    };

    const algorithms = {
      bubble: bubbleSort,
      quick: quickSort,
      merge: mergeSort,
      insertion: insertionSort,
      selection: selectionSort,
    };

    await algorithms[algorithm](array, onStep, algorithmSpeeds[algorithm]);
    setIsRunning(false);
  };

  const getBarColor = (index: number) => {
    if (!currentStep) return 'bg-blue-500';
    if (currentStep.sorted.includes(index)) return 'bg-green-500';
    if (currentStep.swapped?.includes(index)) return 'bg-red-500';
    if (currentStep.comparing.includes(index)) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const displayArray = currentStep?.array || array;

  const sortAlgorithmKeys: Record<SortAlgorithm, string> = {
    bubble: 'bubble',
    quick: 'quick',
    merge: 'merge',
    insertion: 'insertion',
    selection: 'selection',
  };

  return (
    <div className="w-full h-full flex flex-col">
      <AlgorithmModal
        isOpen={showModal}
        algorithm={algorithmDatabase[sortAlgorithmKeys[algorithm]] || null}
        onClose={() => setShowModal(false)}
      />

      <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as SortAlgorithm)}
            disabled={isRunning}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="quick">Quick Sort</option>
            <option value="merge">Merge Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="selection">Selection Sort</option>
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
                generateArray();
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
              max="100"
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
              max="500"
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
            <span>Unsorted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Swapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Sorted</span>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-lg shadow-sm p-6 flex items-end justify-center gap-1">
        {displayArray.map((value, index) => (
          <div key={index} className="flex flex-col items-center">
            <span className="text-xs font-bold text-black bg-white px-1 rounded mb-1">
              {value}
            </span>
            <div
              className={`${getBarColor(index)} transition-all duration-100 rounded-t`}
              style={{
                height: `${value}px`,
                width: `${Math.max(10, 800 / displayArray.length)}px`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
