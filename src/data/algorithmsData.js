// ==========================================================================
// AlgoSimple Interactive Algorithm Playground & Visualizer Engines
// Step generator logic with comparisons, swaps, pointers, and Big-O specs
// ==========================================================================

export const ALGORITHM_DEFINITIONS = [
  {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'Searching',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    bestCase: 'O(1)',
    worstCase: 'O(n)',
    description: 'Sequentially checks each element in the collection until a match is found or the end of the collection is reached.',
    codeSnippet: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'Searching',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    bestCase: 'O(1)',
    worstCase: 'O(log n)',
    description: 'Search a sorted array by repeatedly dividing the search interval in half. Compares target value to middle element.',
    codeSnippet: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`
  },
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Sorting',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    bestCase: 'O(n)',
    worstCase: 'O(n²)',
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    codeSnippet: `function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
      }
    }
  }
  return arr;
}`
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Sorting',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    bestCase: 'O(n²)',
    worstCase: 'O(n²)',
    description: 'Divides input into sorted and unsorted regions. Repeatedly finds minimum element from unsorted region and moves it to sorted boundary.',
    codeSnippet: `function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  return arr;
}`
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'Sorting',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    bestCase: 'O(n)',
    worstCase: 'O(n²)',
    description: 'Builds the final sorted array one item at a time by repeatedly taking the next element and inserting it into its correct position among previously sorted elements.',
    codeSnippet: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`
  }
];

// Generate step-by-step frames for Linear Search
export function generateLinearSearchSteps(rawArray, target) {
  const arr = [...rawArray];
  const steps = [];
  let comparisons = 0;

  steps.push({
    array: [...arr],
    highlightIndices: [],
    foundIndex: null,
    comparisons,
    swaps: 0,
    message: `Starting Linear Search for target ${target}...`,
    pointers: {}
  });

  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    if (arr[i] === target) {
      steps.push({
        array: [...arr],
        highlightIndices: [i],
        foundIndex: i,
        comparisons,
        swaps: 0,
        message: `Match found! Array[${i}] = ${arr[i]} == ${target}`,
        pointers: { current: i }
      });
      return steps;
    } else {
      steps.push({
        array: [...arr],
        highlightIndices: [i],
        foundIndex: null,
        comparisons,
        swaps: 0,
        message: `Checking index ${i}: ${arr[i]} !== ${target}. Moving next.`,
        pointers: { current: i }
      });
    }
  }

  steps.push({
    array: [...arr],
    highlightIndices: [],
    foundIndex: -1,
    comparisons,
    swaps: 0,
    message: `Target ${target} was not found in array. Return -1.`,
    pointers: {}
  });

  return steps;
}

// Generate step-by-step frames for Binary Search
export function generateBinarySearchSteps(rawArray, target) {
  // Ensure array is sorted for binary search
  const arr = [...rawArray].sort((a, b) => a - b);
  const steps = [];
  let comparisons = 0;
  let low = 0;
  let high = arr.length - 1;

  steps.push({
    array: [...arr],
    highlightIndices: [],
    low,
    high,
    mid: null,
    foundIndex: null,
    comparisons,
    swaps: 0,
    message: `Sorted array prepared. Search target: ${target}. Window: [0, ${high}]`,
    pointers: { low, high }
  });

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    comparisons++;

    steps.push({
      array: [...arr],
      highlightIndices: [mid],
      low,
      high,
      mid,
      foundIndex: null,
      comparisons,
      swaps: 0,
      message: `Examining mid index ${mid} (value: ${arr[mid]}). Range: [${low} .. ${high}]`,
      pointers: { low, mid, high }
    });

    if (arr[mid] === target) {
      steps.push({
        array: [...arr],
        highlightIndices: [mid],
        low,
        high,
        mid,
        foundIndex: mid,
        comparisons,
        swaps: 0,
        message: `🎯 Target ${target} located at index ${mid}!`,
        pointers: { low, mid, high }
      });
      return steps;
    }

    if (arr[mid] < target) {
      steps.push({
        array: [...arr],
        highlightIndices: [mid],
        low,
        high,
        mid,
        foundIndex: null,
        comparisons,
        swaps: 0,
        message: `${arr[mid]} < ${target}. Discarding left half. New low = ${mid + 1}.`,
        pointers: { low, mid, high }
      });
      low = mid + 1;
    } else {
      steps.push({
        array: [...arr],
        highlightIndices: [mid],
        low,
        high,
        mid,
        foundIndex: null,
        comparisons,
        swaps: 0,
        message: `${arr[mid]} > ${target}. Discarding right half. New high = ${mid - 1}.`,
        pointers: { low, mid, high }
      });
      high = mid - 1;
    }
  }

  steps.push({
    array: [...arr],
    highlightIndices: [],
    low,
    high,
    mid: null,
    foundIndex: -1,
    comparisons,
    swaps: 0,
    message: `Interval exhausted (low > high). Target ${target} not found. Return -1.`,
    pointers: {}
  });

  return steps;
}

// Generate step-by-step frames for Bubble Sort
export function generateBubbleSortSteps(rawArray) {
  const arr = [...rawArray];
  const steps = [];
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;
  const sortedIndices = new Set();

  steps.push({
    array: [...arr],
    highlightIndices: [],
    sortedIndices: Array.from(sortedIndices),
    comparisons,
    swaps,
    message: 'Starting Bubble Sort...',
    pointers: {}
  });

  for (let i = 0; i < n; i++) {
    let swappedInPass = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;

      steps.push({
        array: [...arr],
        highlightIndices: [j, j + 1],
        sortedIndices: Array.from(sortedIndices),
        comparisons,
        swaps,
        message: `Comparing ${arr[j]} and ${arr[j + 1]} at indices ${j} & ${j + 1}`,
        pointers: { j, 'j+1': j + 1 }
      });

      if (arr[j] > arr[j + 1]) {
        swaps++;
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swappedInPass = true;

        steps.push({
          array: [...arr],
          highlightIndices: [j, j + 1],
          swappedIndices: [j, j + 1],
          sortedIndices: Array.from(sortedIndices),
          comparisons,
          swaps,
          message: `Swapped: ${arr[j + 1]} > ${arr[j]} → New order: [${arr[j]}, ${arr[j + 1]}]`,
          pointers: { j, 'j+1': j + 1 }
        });
      }
    }
    sortedIndices.add(n - i - 1);
  }

  // Mark all remaining sorted
  for (let i = 0; i < n; i++) sortedIndices.add(i);

  steps.push({
    array: [...arr],
    highlightIndices: [],
    sortedIndices: Array.from(sortedIndices),
    comparisons,
    swaps,
    message: `✨ Array is completely sorted in ${comparisons} comparisons and ${swaps} swaps!`,
    pointers: {}
  });

  return steps;
}

// Generate step-by-step frames for Selection Sort
export function generateSelectionSortSteps(rawArray) {
  const arr = [...rawArray];
  const steps = [];
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;
  const sortedIndices = new Set();

  steps.push({
    array: [...arr],
    highlightIndices: [],
    sortedIndices: Array.from(sortedIndices),
    comparisons,
    swaps,
    message: 'Starting Selection Sort...',
    pointers: {}
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    steps.push({
      array: [...arr],
      highlightIndices: [i],
      minIdx,
      sortedIndices: Array.from(sortedIndices),
      comparisons,
      swaps,
      message: `Pass ${i + 1}: Initial min candidate is arr[${i}] = ${arr[i]}`,
      pointers: { i, min: minIdx }
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        steps.push({
          array: [...arr],
          highlightIndices: [i, j],
          minIdx,
          sortedIndices: Array.from(sortedIndices),
          comparisons,
          swaps,
          message: `Found new minimum value ${arr[minIdx]} at index ${minIdx}!`,
          pointers: { i, j, min: minIdx }
        });
      } else {
        steps.push({
          array: [...arr],
          highlightIndices: [i, j],
          minIdx,
          sortedIndices: Array.from(sortedIndices),
          comparisons,
          swaps,
          message: `Checking arr[${j}] = ${arr[j]} (current min is ${arr[minIdx]})`,
          pointers: { i, j, min: minIdx }
        });
      }
    }

    if (minIdx !== i) {
      swaps++;
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({
        array: [...arr],
        highlightIndices: [i, minIdx],
        swappedIndices: [i, minIdx],
        sortedIndices: Array.from(sortedIndices),
        comparisons,
        swaps,
        message: `Swapped minimum ${arr[i]} into sorted position index ${i}`,
        pointers: { i, min: minIdx }
      });
    }

    sortedIndices.add(i);
  }

  for (let k = 0; k < n; k++) sortedIndices.add(k);

  steps.push({
    array: [...arr],
    highlightIndices: [],
    sortedIndices: Array.from(sortedIndices),
    comparisons,
    swaps,
    message: `✨ Selection Sort complete! Total comparisons: ${comparisons}, swaps: ${swaps}.`,
    pointers: {}
  });

  return steps;
}

// Generate step-by-step frames for Insertion Sort
export function generateInsertionSortSteps(rawArray) {
  const arr = [...rawArray];
  const steps = [];
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;
  const sortedIndices = new Set([0]);

  steps.push({
    array: [...arr],
    highlightIndices: [0],
    sortedIndices: Array.from(sortedIndices),
    comparisons,
    swaps,
    message: 'Starting Insertion Sort. First element [0] is already trivially sorted.',
    pointers: { sortedBoundary: 0 }
  });

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    steps.push({
      array: [...arr],
      highlightIndices: [i],
      keyIndex: i,
      sortedIndices: Array.from(sortedIndices),
      comparisons,
      swaps,
      message: `Extracting key = ${key} at index ${i} to insert into sorted prefix`,
      pointers: { key: i, compare: j }
    });

    while (j >= 0 && arr[j] > key) {
      comparisons++;
      swaps++;
      arr[j + 1] = arr[j];
      steps.push({
        array: [...arr],
        highlightIndices: [j, j + 1],
        keyIndex: i,
        sortedIndices: Array.from(sortedIndices),
        comparisons,
        swaps,
        message: `Shifted ${arr[j]} right to index ${j + 1}`,
        pointers: { shifted: j + 1, compare: j }
      });
      j--;
    }

    if (j >= 0) comparisons++; // Final comparison that broke the while loop

    arr[j + 1] = key;
    sortedIndices.add(i);

    steps.push({
      array: [...arr],
      highlightIndices: [j + 1],
      sortedIndices: Array.from(sortedIndices),
      comparisons,
      swaps,
      message: `Inserted key ${key} into position ${j + 1}`,
      pointers: { inserted: j + 1 }
    });
  }

  steps.push({
    array: [...arr],
    highlightIndices: [],
    sortedIndices: Array.from(new Set(arr.map((_, idx) => idx))),
    comparisons,
    swaps,
    message: `✨ Insertion Sort complete! Array fully organized.`,
    pointers: {}
  });

  return steps;
}
