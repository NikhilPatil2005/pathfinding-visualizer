import { SearchStep } from '../types';

export const linearSearch = async (
  array: number[],
  target: number,
  onStep: (step: SearchStep) => void,
  speed: number
): Promise<number> => {
  const searched: number[] = [];

  for (let i = 0; i < array.length; i++) {
    onStep({ array, checking: i, found: false, searched: [...searched] });
    await new Promise(resolve => setTimeout(resolve, speed));

    if (array[i] === target) {
      onStep({ array, checking: i, found: true, searched: [...searched, i] });
      return i;
    }

    searched.push(i);
  }

  return -1;
};

export const binarySearch = async (
  array: number[],
  target: number,
  onStep: (step: SearchStep) => void,
  speed: number
): Promise<number> => {
  const sorted = [...array].sort((a, b) => a - b);
  let left = 0;
  let right = sorted.length - 1;
  const searched: number[] = [];

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    onStep({ array: sorted, checking: mid, found: false, searched: [...searched] });
    await new Promise(resolve => setTimeout(resolve, speed));

    if (sorted[mid] === target) {
      onStep({ array: sorted, checking: mid, found: true, searched: [...searched, mid] });
      return mid;
    }

    searched.push(mid);

    if (sorted[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
};

export const jumpSearch = async (
  array: number[],
  target: number,
  onStep: (step: SearchStep) => void,
  speed: number
): Promise<number> => {
  const sorted = [...array].sort((a, b) => a - b);
  const n = sorted.length;
  const step = Math.floor(Math.sqrt(n));
  let prev = 0;
  const searched: number[] = [];

  while (sorted[Math.min(step, n) - 1] < target) {
    onStep({ array: sorted, checking: Math.min(step, n) - 1, found: false, searched: [...searched] });
    await new Promise(resolve => setTimeout(resolve, speed));

    searched.push(Math.min(step, n) - 1);
    prev = step;

    if (prev >= n) {
      return -1;
    }
  }

  for (let i = prev; i < Math.min(step, n); i++) {
    onStep({ array: sorted, checking: i, found: false, searched: [...searched] });
    await new Promise(resolve => setTimeout(resolve, speed));

    if (sorted[i] === target) {
      onStep({ array: sorted, checking: i, found: true, searched: [...searched, i] });
      return i;
    }

    searched.push(i);
  }

  return -1;
};
