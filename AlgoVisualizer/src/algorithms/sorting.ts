import { SortStep } from '../types';

export const bubbleSort = async (
  array: number[],
  onStep: (step: SortStep) => void,
  speed: number
): Promise<void> => {
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      onStep({ array: [...arr], comparing: [j, j + 1], sorted: [] });
      await new Promise(resolve => setTimeout(resolve, speed));

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        onStep({ array: [...arr], comparing: [j, j + 1], sorted: [], swapped: [j, j + 1] });
        await new Promise(resolve => setTimeout(resolve, speed));
      }
    }
  }

  onStep({ array: [...arr], comparing: [], sorted: arr.map((_, i) => i) });
};

export const quickSort = async (
  array: number[],
  onStep: (step: SortStep) => void,
  speed: number
): Promise<void> => {
  const arr = [...array];

  const partition = async (low: number, high: number): Promise<number> => {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      onStep({ array: [...arr], comparing: [j, high], sorted: [] });
      await new Promise(resolve => setTimeout(resolve, speed));

      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        onStep({ array: [...arr], comparing: [i, j], sorted: [], swapped: [i, j] });
        await new Promise(resolve => setTimeout(resolve, speed));
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    onStep({ array: [...arr], comparing: [i + 1, high], sorted: [], swapped: [i + 1, high] });
    await new Promise(resolve => setTimeout(resolve, speed));

    return i + 1;
  };

  const sort = async (low: number, high: number): Promise<void> => {
    if (low < high) {
      const pi = await partition(low, high);
      await sort(low, pi - 1);
      await sort(pi + 1, high);
    }
  };

  await sort(0, arr.length - 1);
  onStep({ array: [...arr], comparing: [], sorted: arr.map((_, i) => i) });
};

export const mergeSort = async (
  array: number[],
  onStep: (step: SortStep) => void,
  speed: number
): Promise<void> => {
  const arr = [...array];

  const merge = async (left: number, mid: number, right: number): Promise<void> => {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
      onStep({ array: [...arr], comparing: [left + i, mid + 1 + j], sorted: [] });
      await new Promise(resolve => setTimeout(resolve, speed));

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      k++;
      onStep({ array: [...arr], comparing: [k - 1], sorted: [] });
      await new Promise(resolve => setTimeout(resolve, speed));
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      i++;
      k++;
      onStep({ array: [...arr], comparing: [k - 1], sorted: [] });
      await new Promise(resolve => setTimeout(resolve, speed));
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      j++;
      k++;
      onStep({ array: [...arr], comparing: [k - 1], sorted: [] });
      await new Promise(resolve => setTimeout(resolve, speed));
    }
  };

  const sort = async (left: number, right: number): Promise<void> => {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      await sort(left, mid);
      await sort(mid + 1, right);
      await merge(left, mid, right);
    }
  };

  await sort(0, arr.length - 1);
  onStep({ array: [...arr], comparing: [], sorted: arr.map((_, i) => i) });
};

export const insertionSort = async (
  array: number[],
  onStep: (step: SortStep) => void,
  speed: number
): Promise<void> => {
  const arr = [...array];

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;

    onStep({ array: [...arr], comparing: [i], sorted: [] });
    await new Promise(resolve => setTimeout(resolve, speed));

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      onStep({ array: [...arr], comparing: [j, j + 1], sorted: [], swapped: [j, j + 1] });
      await new Promise(resolve => setTimeout(resolve, speed));
      j--;
    }

    arr[j + 1] = key;
    onStep({ array: [...arr], comparing: [j + 1], sorted: [] });
    await new Promise(resolve => setTimeout(resolve, speed));
  }

  onStep({ array: [...arr], comparing: [], sorted: arr.map((_, i) => i) });
};

export const selectionSort = async (
  array: number[],
  onStep: (step: SortStep) => void,
  speed: number
): Promise<void> => {
  const arr = [...array];

  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < arr.length; j++) {
      onStep({ array: [...arr], comparing: [minIdx, j], sorted: [] });
      await new Promise(resolve => setTimeout(resolve, speed));

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      onStep({ array: [...arr], comparing: [i, minIdx], sorted: [], swapped: [i, minIdx] });
      await new Promise(resolve => setTimeout(resolve, speed));
    }
  }

  onStep({ array: [...arr], comparing: [], sorted: arr.map((_, i) => i) });
};
