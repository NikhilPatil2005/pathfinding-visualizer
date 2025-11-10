export interface AlgorithmInfo {
  name: string;
  description: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  pseudocode: string;
  keyPoints: string[];
  use_cases: string[];
}

export const algorithmDatabase: Record<string, AlgorithmInfo> = {
  bubble: {
    name: 'Bubble Sort',
    description: 'Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure bubbleSort(array)
  n = length(array)
  for i = 0 to n-1 do
    for j = 0 to n-i-2 do
      if array[j] > array[j+1] then
        swap(array[j], array[j+1])
      end if
    end for
  end for
end procedure`,
    keyPoints: [
      'Compares adjacent elements',
      'Swaps if they are in wrong order',
      'Continues until array is sorted',
      'Stable sorting algorithm',
      'In-place sorting',
    ],
    use_cases: [
      'Educational purposes',
      'Small datasets',
      'Nearly sorted data',
    ],
  },

  quick: {
    name: 'Quick Sort',
    description: 'Quick Sort is a divide-and-conquer algorithm. It works by selecting a pivot element and partitioning the other elements into two sub-arrays according to whether they are less than or greater than the pivot.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(log n)',
    pseudocode: `procedure quickSort(array, low, high)
  if low < high then
    pi = partition(array, low, high)
    quickSort(array, low, pi-1)
    quickSort(array, pi+1, high)
  end if
end procedure

procedure partition(array, low, high)
  pivot = array[high]
  i = low - 1
  for j = low to high-1 do
    if array[j] < pivot then
      i = i + 1
      swap(array[i], array[j])
    end if
  end for
  swap(array[i+1], array[high])
  return i + 1
end procedure`,
    keyPoints: [
      'Divide-and-conquer approach',
      'Selects a pivot element',
      'Partitions around the pivot',
      'Generally faster than other simple sorts',
      'Not stable (without modifications)',
    ],
    use_cases: [
      'Large datasets',
      'General-purpose sorting',
      'In-memory sorting',
    ],
  },

  merge: {
    name: 'Merge Sort',
    description: 'Merge Sort is a divide-and-conquer algorithm that divides the input array into two halves, recursively sorts them, and then merges the sorted halves back together.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    spaceComplexity: 'O(n)',
    pseudocode: `procedure mergeSort(array, left, right)
  if left < right then
    mid = (left + right) / 2
    mergeSort(array, left, mid)
    mergeSort(array, mid+1, right)
    merge(array, left, mid, right)
  end if
end procedure

procedure merge(array, left, mid, right)
  leftArr = array[left...mid]
  rightArr = array[mid+1...right]
  i = 0, j = 0, k = left
  while i < length(leftArr) and j < length(rightArr) do
    if leftArr[i] <= rightArr[j] then
      array[k] = leftArr[i]
      i = i + 1
    else
      array[k] = rightArr[j]
      j = j + 1
    end if
    k = k + 1
  end while
  copy remaining elements
end procedure`,
    keyPoints: [
      'Divide-and-conquer approach',
      'Guaranteed O(n log n) performance',
      'Stable sorting algorithm',
      'Requires extra space',
      'Good for linked lists',
    ],
    use_cases: [
      'Large datasets',
      'External sorting',
      'When guaranteed O(n log n) needed',
    ],
  },

  insertion: {
    name: 'Insertion Sort',
    description: 'Insertion Sort builds the final sorted array one item at a time. It iterates through an input array and for each element, finds the place it belongs in the sorted array and inserts it there.',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure insertionSort(array)
  for i = 1 to length(array)-1 do
    key = array[i]
    j = i - 1
    while j >= 0 and array[j] > key do
      array[j+1] = array[j]
      j = j - 1
    end while
    array[j+1] = key
  end for
end procedure`,
    keyPoints: [
      'Builds sorted array incrementally',
      'Efficient for small datasets',
      'Stable sorting algorithm',
      'In-place sorting',
      'Adaptive (efficient for nearly sorted data)',
    ],
    use_cases: [
      'Small datasets',
      'Nearly sorted data',
      'Online sorting',
    ],
  },

  selection: {
    name: 'Selection Sort',
    description: 'Selection Sort divides the input into sorted and unsorted regions. It repeatedly finds the minimum element from the unsorted region and places it at the beginning.',
    timeComplexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure selectionSort(array)
  n = length(array)
  for i = 0 to n-1 do
    minIdx = i
    for j = i+1 to n-1 do
      if array[j] < array[minIdx] then
        minIdx = j
      end if
    end for
    if minIdx != i then
      swap(array[i], array[minIdx])
    end if
  end for
end procedure`,
    keyPoints: [
      'Finds minimum element',
      'Places it at correct position',
      'Not stable',
      'In-place sorting',
      'Minimal swaps required',
    ],
    use_cases: [
      'Small datasets',
      'When memory is limited',
      'When write operations are expensive',
    ],
  },

  linear: {
    name: 'Linear Search',
    description: 'Linear Search is a simple search algorithm that checks every element in the array sequentially until the target element is found or the end of the array is reached.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
    },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure linearSearch(array, target)
  for i = 0 to length(array)-1 do
    if array[i] == target then
      return i
    end if
  end for
  return -1
end procedure`,
    keyPoints: [
      'Checks elements sequentially',
      'Works on unsorted arrays',
      'Simple and straightforward',
      'Suitable for small arrays',
      'No preprocessing required',
    ],
    use_cases: [
      'Unsorted data',
      'Small datasets',
      'First occurrence search',
    ],
  },

  binary: {
    name: 'Binary Search',
    description: 'Binary Search is an efficient algorithm for finding an item in a sorted array. It works by repeatedly dividing the search interval in half.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
    },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure binarySearch(array, target)
  left = 0
  right = length(array) - 1
  while left <= right do
    mid = (left + right) / 2
    if array[mid] == target then
      return mid
    else if array[mid] < target then
      left = mid + 1
    else
      right = mid - 1
    end if
  end while
  return -1
end procedure`,
    keyPoints: [
      'Requires sorted array',
      'Divides search space by half each iteration',
      'Very efficient for large sorted arrays',
      'Logarithmic time complexity',
      'Cannot be used on unsorted data',
    ],
    use_cases: [
      'Sorted datasets',
      'Large datasets',
      'Efficient searching',
    ],
  },

  jump: {
    name: 'Jump Search',
    description: 'Jump Search is a search algorithm for sorted arrays that works by jumping ahead by fixed steps and then linearly searching in the block where the element is likely to be.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(√n)',
      worst: 'O(√n)',
    },
    spaceComplexity: 'O(1)',
    pseudocode: `procedure jumpSearch(array, target)
  n = length(array)
  step = √n
  prev = 0
  while array[min(step, n)-1] < target do
    prev = step
    step = step + √n
    if prev >= n then
      return -1
    end if
  end while
  while array[prev] < target do
    prev = prev + 1
    if prev == min(step, n) then
      return -1
    end if
  end while
  if array[prev] == target then
    return prev
  end if
  return -1
end procedure`,
    keyPoints: [
      'Works on sorted arrays',
      'Jumps by fixed steps',
      'Better than linear for large arrays',
      'Not as efficient as binary search',
      'Intermediate complexity',
    ],
    use_cases: [
      'Sorted datasets',
      'When binary search is not available',
      'Medium-sized datasets',
    ],
  },

  dijkstra: {
    name: 'Dijkstra\'s Algorithm',
    description: 'Dijkstra\'s Algorithm finds the shortest path between nodes in a graph. It starts from a source node and progressively explores the graph, maintaining the shortest known distance to each node.',
    timeComplexity: {
      best: 'O((V + E) log V)',
      average: 'O((V + E) log V)',
      worst: 'O((V + E) log V)',
    },
    spaceComplexity: 'O(V)',
    pseudocode: `procedure dijkstra(graph, start, end)
  distances = initialize with infinity
  distances[start] = 0
  unvisited = all nodes
  while unvisited is not empty do
    current = node with min distance in unvisited
    unvisited.remove(current)
    if current == end then
      return path
    end if
    for each neighbor of current do
      if neighbor in unvisited then
        newDistance = distances[current] + weight(current, neighbor)
        if newDistance < distances[neighbor] then
          distances[neighbor] = newDistance
          update parent[neighbor] = current
        end if
      end if
    end for
  end while
end procedure`,
    keyPoints: [
      'Finds shortest path in weighted graphs',
      'Greedy algorithm',
      'Cannot handle negative weights',
      'Uses distance tracking',
      'Optimal for non-negative weights',
    ],
    use_cases: [
      'GPS navigation',
      'Network routing',
      'Game pathfinding',
    ],
  },

  astar: {
    name: 'A* Algorithm',
    description: 'A* is an informed search algorithm that combines the benefits of Dijkstra\'s and greedy best-first search. It uses a heuristic function to guide the search towards the goal.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(n)',
    },
    spaceComplexity: 'O(n)',
    pseudocode: `procedure aStar(graph, start, goal)
  openSet = {start}
  cameFrom = empty map
  gScore[start] = 0
  fScore[start] = heuristic(start, goal)
  while openSet is not empty do
    current = node in openSet with lowest fScore
    if current == goal then
      return reconstructPath(cameFrom, current)
    end if
    openSet.remove(current)
    for each neighbor of current do
      tentativeGScore = gScore[current] + distance(current, neighbor)
      if tentativeGScore < gScore[neighbor] then
        cameFrom[neighbor] = current
        gScore[neighbor] = tentativeGScore
        fScore[neighbor] = gScore[neighbor] + heuristic(neighbor, goal)
        openSet.add(neighbor)
      end if
    end for
  end while
end procedure`,
    keyPoints: [
      'Combines Dijkstra and greedy search',
      'Uses heuristic function',
      'More efficient than Dijkstra',
      'Requires admissible heuristic',
      'Optimal and complete',
    ],
    use_cases: [
      'Game AI pathfinding',
      'Robot navigation',
      'GPS systems',
    ],
  },

  bfs: {
    name: 'Breadth-First Search (BFS)',
    description: 'BFS is a graph traversal algorithm that explores vertices in layers. It starts from the source vertex and visits all neighbors at the current depth before moving to vertices at the next depth level.',
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
    },
    spaceComplexity: 'O(V)',
    pseudocode: `procedure bfs(graph, start, goal)
  queue = {start}
  visited = {start}
  cameFrom = empty map
  while queue is not empty do
    current = queue.dequeue()
    if current == goal then
      return reconstructPath(cameFrom, current)
    end if
    for each neighbor of current do
      if neighbor not in visited then
        visited.add(neighbor)
        cameFrom[neighbor] = current
        queue.enqueue(neighbor)
      end if
    end for
  end while
end procedure`,
    keyPoints: [
      'Explores level by level',
      'Uses queue (FIFO)',
      'Finds shortest path in unweighted graphs',
      'Complete algorithm',
      'Not optimal for weighted graphs',
    ],
    use_cases: [
      'Shortest path in unweighted graphs',
      'Social network analysis',
      'Web crawling',
    ],
  },

  dfs: {
    name: 'Depth-First Search (DFS)',
    description: 'DFS is a graph traversal algorithm that explores as far as possible along each branch before backtracking. It starts from the source vertex and goes deep into the graph.',
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
    },
    spaceComplexity: 'O(V)',
    pseudocode: `procedure dfs(graph, start, goal)
  stack = {start}
  visited = {start}
  cameFrom = empty map
  while stack is not empty do
    current = stack.pop()
    if current == goal then
      return reconstructPath(cameFrom, current)
    end if
    for each neighbor of current do
      if neighbor not in visited then
        visited.add(neighbor)
        cameFrom[neighbor] = current
        stack.push(neighbor)
      end if
    end for
  end while
end procedure`,
    keyPoints: [
      'Explores deep into graph first',
      'Uses stack (LIFO)',
      'Can find any path to goal',
      'Memory efficient for large graphs',
      'May not find shortest path',
    ],
    use_cases: [
      'Topological sorting',
      'Cycle detection',
      'Backtracking problems',
    ],
  },
};
