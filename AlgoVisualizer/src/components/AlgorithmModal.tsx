import { X } from 'lucide-react';
import { AlgorithmInfo } from '../data/algorithmInfo';

interface AlgorithmModalProps {
  isOpen: boolean;
  algorithm: AlgorithmInfo | null;
  onClose: () => void;
}

export default function AlgorithmModal({ isOpen, algorithm, onClose }: AlgorithmModalProps) {
  if (!isOpen || !algorithm) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{algorithm.name}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{algorithm.description}</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Complexity Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-600 mb-1">Best Case</p>
                <p className="text-xl font-mono font-bold text-blue-600">{algorithm.timeComplexity.best}</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-600 mb-1">Average Case</p>
                <p className="text-xl font-mono font-bold text-orange-600">{algorithm.timeComplexity.average}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-600 mb-1">Worst Case</p>
                <p className="text-xl font-mono font-bold text-red-600">{algorithm.timeComplexity.worst}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-600 mb-1">Space</p>
                <p className="text-xl font-mono font-bold text-green-600">{algorithm.spaceComplexity}</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Pseudocode</h3>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm font-mono text-gray-100 whitespace-pre-wrap break-words">
                {algorithm.pseudocode}
              </pre>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Points</h3>
            <ul className="space-y-2">
              {algorithm.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 pt-0.5">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Use Cases</h3>
            <div className="flex flex-wrap gap-2">
              {algorithm.use_cases.map((useCase, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                >
                  {useCase}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
