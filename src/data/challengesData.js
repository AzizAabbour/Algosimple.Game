// ==========================================================================
// AlgoSimple Programming Challenges Catalog
// Comprehensive interactive problems with test cases, starter code, and hints
// ==========================================================================

export const CHALLENGES = [
  // --- ZONE 1: THE BEGINNING ---
  {
    id: 'ch-var-swap',
    zoneId: 'zone-1',
    title: 'Value Inversion Matrix',
    subtitle: 'Variables & Arithmetic',
    difficulty: 'Easy',
    xpReward: 50,
    timeLimit: 180,
    functionName: 'swapValues',
    description: 'Create a function that takes two numbers `a` and `b` and returns an array containing `[b, a]` (their swapped values).',
    concept: 'Variables & Expressions',
    starterCode: `function swapValues(a, b) {
  // Return an array with swapped values [b, a]
  
}
`,
    testCases: [
      { input: [5, 10], expected: [10, 5] },
      { input: [42, 99], expected: [99, 42] },
      { input: [-7, 3], expected: [3, -7] },
      { input: [0, 100], expected: [100, 0] }
    ],
    hints: [
      'Think about creating an array literal with square brackets `[...]`.',
      'The first element of the returned array should be the second parameter `b`.',
      'Example solution structure: `return [b, a];`'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Memory Matrix Unlocked',
      algorithmId: null,
      message: 'You have stabilized the memory variable registers!'
    }
  },
  {
    id: 'ch-even-odd',
    zoneId: 'zone-1',
    title: 'Parity Resonance',
    subtitle: 'Modulo & Boolean Logic',
    difficulty: 'Easy',
    xpReward: 60,
    timeLimit: 180,
    functionName: 'isEven',
    description: 'Determine if a given integer `n` is an even number. Return `true` if it is even, or `false` if it is odd.',
    concept: 'Conditional Evaluation & Modulo',
    starterCode: `function isEven(n) {
  // Return true if n is even, false otherwise
  
}
`,
    testCases: [
      { input: [4], expected: true },
      { input: [7], expected: false },
      { input: [0], expected: true },
      { input: [-8], expected: true },
      { input: [-15], expected: false }
    ],
    hints: [
      'The remainder operator `%` returns the remainder of division.',
      'An integer is even if dividing it by 2 leaves a remainder of 0.',
      'Check if `n % 2 === 0`.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Boolean Logic Stream',
      algorithmId: null,
      message: 'Binary decisions now flow freely through the core.'
    }
  },
  {
    id: 'ch-temperature-convert',
    zoneId: 'zone-1',
    title: 'Thermal Flux Regulator',
    subtitle: 'Formulas & Precision',
    difficulty: 'Easy',
    xpReward: 70,
    timeLimit: 180,
    functionName: 'celsiusToFahrenheit',
    description: 'Convert a temperature in Celsius `c` to Fahrenheit using the formula `(c * 9/5) + 32`. Return the calculated number.',
    concept: 'Arithmetic Precedence',
    starterCode: `function celsiusToFahrenheit(c) {
  // Convert Celsius to Fahrenheit
  
}
`,
    testCases: [
      { input: [0], expected: 32 },
      { input: [100], expected: 212 },
      { input: [-40], expected: -40 },
      { input: [25], expected: 77 }
    ],
    hints: [
      'Multiply the input `c` by 9/5 (or 1.8), then add 32.',
      'JavaScript follows standard mathematical operator precedence.',
      'Return `(c * 9 / 5) + 32;`'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Arithmetic Engine Activated',
      algorithmId: null,
      message: 'Precision mathematical floating-point registers enabled!'
    }
  },

  // --- ZONE 2: THE FLOW ---
  {
    id: 'ch-sum-range',
    zoneId: 'zone-2',
    title: 'The Accumulator Loop',
    subtitle: 'Iterative Accumulation',
    difficulty: 'Easy',
    xpReward: 80,
    timeLimit: 240,
    functionName: 'sumRange',
    description: 'Write a function `sumRange(n)` that returns the sum of all integers from `1` up to and including `n`. For example, `sumRange(4)` is `1 + 2 + 3 + 4 = 10`.',
    concept: 'For Loop & Accumulation',
    starterCode: `function sumRange(n) {
  // Calculate 1 + 2 + ... + n
  
}
`,
    testCases: [
      { input: [4], expected: 10 },
      { input: [1], expected: 1 },
      { input: [5], expected: 15 },
      { input: [10], expected: 55 },
      { input: [100], expected: 5050 }
    ],
    hints: [
      'Initialize a variable `let total = 0;` before the loop.',
      'Use a `for (let i = 1; i <= n; i++)` loop to iterate.',
      'Add `i` to `total` on each iteration, then return `total`.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Loop Engine Activated',
      algorithmId: null,
      message: 'Iterative computation power unlocked!'
    }
  },
  {
    id: 'ch-fizzbuzz',
    zoneId: 'zone-2',
    title: 'Harmonic Signal Filter',
    subtitle: 'Multi-branch Conditions',
    difficulty: 'Medium',
    xpReward: 100,
    timeLimit: 240,
    functionName: 'fizzBuzz',
    description: 'For a given number `n`, return an array of strings from `1` to `n`. If a number is divisible by 3, use "Fizz"; if divisible by 5, use "Buzz"; if divisible by both 3 and 5, use "FizzBuzz"; otherwise use the number as a string.',
    concept: 'Branching Flow Logic',
    starterCode: `function fizzBuzz(n) {
  // Return array of strings from 1 to n with FizzBuzz rules
  
}
`,
    testCases: [
      { input: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
      { input: [15], expected: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz'] },
      { input: [1], expected: ['1'] }
    ],
    hints: [
      'Check the most specific condition first: `i % 15 === 0` (or divisible by 3 AND 5).',
      'Next check `i % 3 === 0` then `i % 5 === 0`.',
      'Otherwise push `String(i)` into your result array.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Branching Matrix',
      algorithmId: null,
      message: 'Complex decision trees unlocked in the Flow zone.'
    }
  },
  {
    id: 'ch-count-digits',
    zoneId: 'zone-2',
    title: 'While Loop Decimator',
    subtitle: 'While Iteration',
    difficulty: 'Medium',
    xpReward: 110,
    timeLimit: 240,
    functionName: 'countDigits',
    description: 'Given a non-negative integer `num`, return the number of digits it contains using a while loop division approach. `countDigits(0)` should return 1.',
    concept: 'While Loops & Division',
    starterCode: `function countDigits(num) {
  // Count how many digits are in num
  
}
`,
    testCases: [
      { input: [0], expected: 1 },
      { input: [7], expected: 1 },
      { input: [149], expected: 3 },
      { input: [90812], expected: 5 },
      { input: [1000000], expected: 7 }
    ],
    hints: [
      'If `num === 0`, handle it as a special case returning 1.',
      'In a while loop `while (num > 0)`, divide `num` by 10 and use `Math.floor(num / 10)`.',
      'Increment a counter variable in each step.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Dynamic While Matrix',
      algorithmId: null,
      message: 'Unbounded loop control mastered!'
    }
  },

  // --- ZONE 3: THE DATA LAB ---
  {
    id: 'ch-find-max',
    zoneId: 'zone-3',
    title: 'Find the Peak Magnitude',
    subtitle: 'Array Traversal',
    difficulty: 'Easy',
    xpReward: 90,
    timeLimit: 200,
    functionName: 'findMax',
    description: 'Given a non-empty array of numbers `numbers`, return the largest number in the array.',
    concept: 'Array Scanning & State Tracking',
    starterCode: `function findMax(numbers) {
  // Return the largest number in the array
  
}
`,
    testCases: [
      { input: [[4, 7, 2, 9, 1]], expected: 9 },
      { input: [[-10, -3, -50, -2]], expected: -2 },
      { input: [[100]], expected: 100 },
      { input: [[15, 20, 20, 10, 5]], expected: 20 }
    ],
    hints: [
      'Start by setting `let max = numbers[0];` as your candidate.',
      'Iterate through the rest of the array using a loop.',
      'If you encounter a number greater than `max`, update `max`.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Linear Scan Protocol',
      algorithmId: 'linear-search',
      message: 'Linear Search Algorithm Discovered!'
    }
  },
  {
    id: 'ch-reverse-array',
    zoneId: 'zone-3',
    title: 'Array Inversion Chamber',
    subtitle: 'Two-Pointer Technique',
    difficulty: 'Medium',
    xpReward: 120,
    timeLimit: 240,
    functionName: 'reverseArray',
    description: 'Write a function that reverses an array in-place or returns a new reversed array without using the built-in `Array.prototype.reverse()` method.',
    concept: 'Two Pointers & Array Manipulation',
    starterCode: `function reverseArray(arr) {
  // Return a new array with elements in reversed order
  
}
`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { input: [['a', 'b', 'c']], expected: ['c', 'b', 'a'] },
      { input: [[42]], expected: [42] },
      { input: [[]], expected: [] }
    ],
    hints: [
      'You can build a new array by iterating backward from `arr.length - 1` down to `0`.',
      'Alternatively, use two pointers `left = 0` and `right = arr.length - 1` swapping elements until they meet.',
      'Return the reversed array.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Two-Pointer Technique',
      algorithmId: null,
      message: 'Dual-pointer spatial scanning unlocked!'
    }
  },
  {
    id: 'ch-palindrome-check',
    zoneId: 'zone-3',
    title: 'Symmetry Resonance',
    subtitle: 'String & Character Scanning',
    difficulty: 'Medium',
    xpReward: 110,
    timeLimit: 200,
    functionName: 'isPalindrome',
    description: 'Check if a given string `str` is a palindrome (reads identical forwards and backwards, ignoring case and non-alphanumeric characters).',
    concept: 'String Sanitization & Symmetry',
    starterCode: `function isPalindrome(str) {
  // Return true if str is a palindrome, false otherwise
  
}
`,
    testCases: [
      { input: ['racecar'], expected: true },
      { input: ['A man, a plan, a canal: Panama'], expected: true },
      { input: ['algorithm'], expected: false },
      { input: [' '], expected: true },
      { input: ['0P'], expected: false }
    ],
    hints: [
      'First clean the string: `const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");`',
      'Compare `clean` to its reversed string, or check characters from both ends.',
      '`clean === clean.split("").reverse().join("")` works seamlessly.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'String Parser Grid',
      algorithmId: null,
      message: 'Textual pattern recognition unlocked!'
    }
  },

  // --- ZONE 4: ALGORITHM VALLEY ---
  {
    id: 'ch-binary-search',
    zoneId: 'zone-4',
    title: 'The Logarithmic Divide',
    subtitle: 'Binary Search Algorithm',
    difficulty: 'Medium',
    xpReward: 150,
    timeLimit: 300,
    functionName: 'binarySearch',
    description: 'Implement Binary Search. Given a **sorted** array of integers `nums` and a `target`, return the index of `target` if found. If not present, return `-1`. Efficiency must be O(log n).',
    concept: 'Binary Search O(log n)',
    starterCode: `function binarySearch(nums, target) {
  // Implement Binary Search on sorted array
  
}
`,
    testCases: [
      { input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { input: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { input: [[5], 5], expected: 0 },
      { input: [[1, 3, 5, 7, 9, 11, 13, 15], 11], expected: 5 },
      { input: [[1, 2, 3], 4], expected: -1 }
    ],
    hints: [
      'Maintain two pointers: `let low = 0; let high = nums.length - 1;`',
      'While `low <= high`, calculate `let mid = Math.floor((low + high) / 2);`',
      'If `nums[mid] === target`, return `mid`. If `nums[mid] < target`, move `low = mid + 1`. Else `high = mid - 1`.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Binary Search Discovered',
      algorithmId: 'binary-search',
      message: 'Logarithmic O(log n) Search Algorithm Unlocked in Playground!'
    }
  },
  {
    id: 'ch-bubble-sort',
    zoneId: 'zone-4',
    title: 'The Bubble Ascendance',
    subtitle: 'Bubble Sort Algorithm',
    difficulty: 'Medium',
    xpReward: 160,
    timeLimit: 300,
    functionName: 'bubbleSort',
    description: 'Implement Bubble Sort. Given an array of integers `arr`, sort it in ascending order by repeatedly swapping adjacent elements that are out of order.',
    concept: 'Comparison Sorting O(n²)',
    starterCode: `function bubbleSort(arr) {
  // Sort arr in ascending order using Bubble Sort
  
}
`,
    testCases: [
      { input: [[5, 1, 4, 2, 8]], expected: [1, 2, 4, 5, 8] },
      { input: [[3, 2, 1]], expected: [1, 2, 3] },
      { input: [[1]], expected: [1] },
      { input: [[9, -3, 5, 2, 6, 8, -6, 1, 3]], expected: [-6, -3, 1, 2, 3, 5, 6, 8, 9] }
    ],
    hints: [
      'Use nested loops: outer loop `for (let i = 0; i < arr.length; i++)` and inner loop `for (let j = 0; j < arr.length - i - 1; j++)`.',
      'If `arr[j] > arr[j + 1]`, swap them: `[arr[j], arr[j+1]] = [arr[j+1], arr[j]];`',
      'Return the sorted array.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Bubble Sort Discovered',
      algorithmId: 'bubble-sort',
      message: 'Bubble Sort Algorithm unlocked in Visualizer Playground!'
    }
  },
  {
    id: 'ch-selection-sort',
    zoneId: 'zone-4',
    title: 'Minimum Index Selector',
    subtitle: 'Selection Sort',
    difficulty: 'Medium',
    xpReward: 160,
    timeLimit: 300,
    functionName: 'selectionSort',
    description: 'Implement Selection Sort. In each pass through the array, find the minimum element in the unsorted portion and swap it with the first unsorted element.',
    concept: 'Selection Sorting O(n²)',
    starterCode: `function selectionSort(arr) {
  // Implement Selection Sort
  
}
`,
    testCases: [
      { input: [[64, 25, 12, 22, 11]], expected: [11, 12, 22, 25, 64] },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5] },
      { input: [[-5, 0, -2, 8, 3]], expected: [-5, -2, 0, 3, 8] }
    ],
    hints: [
      'For index `i` from 0 to `arr.length - 1`, assume `minIdx = i`.',
      'Find if any `arr[j] < arr[minIdx]` for `j > i`. Update `minIdx`.',
      'If `minIdx !== i`, swap `arr[i]` and `arr[minIdx]`.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Selection Sort Discovered',
      algorithmId: 'selection-sort',
      message: 'Selection Sort unlocked in Playground!'
    }
  },

  // --- ZONE 5: THE LOGIC CORE ---
  {
    id: 'ch-factorial-recursion',
    zoneId: 'zone-5',
    title: 'The Recursive Echo',
    subtitle: 'Recursive Base Cases',
    difficulty: 'Medium',
    xpReward: 170,
    timeLimit: 240,
    functionName: 'factorial',
    description: 'Calculate the factorial of non-negative integer `n` using recursion. Recall `0! = 1` and `n! = n * (n-1)!`.',
    concept: 'Recursion & Call Stack',
    starterCode: `function factorial(n) {
  // Calculate n! recursively
  
}
`,
    testCases: [
      { input: [0], expected: 1 },
      { input: [1], expected: 1 },
      { input: [5], expected: 120 },
      { input: [7], expected: 5040 }
    ],
    hints: [
      'Identify the base case: If `n <= 1`, return `1`.',
      'Recursive step: return `n * factorial(n - 1)`.',
      'Ensure the recursion terminates to prevent call stack overflow.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Recursive Call Stack Core',
      algorithmId: null,
      message: 'Call Stack Visualization Engine Activated!'
    }
  },
  {
    id: 'ch-fibonacci',
    zoneId: 'zone-5',
    title: 'The Golden Sequence',
    subtitle: 'Fibonacci Generator',
    difficulty: 'Hard',
    xpReward: 200,
    timeLimit: 300,
    functionName: 'fibonacci',
    description: 'Given `n`, return the `n`-th Fibonacci number where `fib(0) = 0`, `fib(1) = 1`, and `fib(n) = fib(n-1) + fib(n-2)`.',
    concept: 'Memoization & Dynamic Recurrence',
    starterCode: `function fibonacci(n) {
  // Return the n-th Fibonacci number
  
}
`,
    testCases: [
      { input: [0], expected: 0 },
      { input: [1], expected: 1 },
      { input: [6], expected: 8 },
      { input: [10], expected: 55 },
      { input: [20], expected: 6765 }
    ],
    hints: [
      'You can use iterative dynamic programming with two variables `a = 0, b = 1` to compute in O(n) time.',
      'For `n = 0`, return 0. For `n = 1`, return 1.',
      'Loop from `2` to `n`: `let next = a + b; a = b; b = next;`'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Dynamic Programming Core',
      algorithmId: null,
      message: 'Memoization and optimal substructure unlocked!'
    }
  },

  // --- ZONE 6: THE ADVANCED GATE ---
  {
    id: 'ch-valid-parentheses',
    zoneId: 'zone-6',
    title: 'Syntax Equilibrium Matrix',
    subtitle: 'Stack Data Structure',
    difficulty: 'Hard',
    xpReward: 220,
    timeLimit: 360,
    functionName: 'isValidBracketSequence',
    description: 'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid using a Stack. Brackets must close in the correct order.',
    concept: 'Stack LIFO Principle',
    starterCode: `function isValidBracketSequence(s) {
  // Use a stack to check bracket balancing
  
}
`,
    testCases: [
      { input: ['()'], expected: true },
      { input: ['()[]{}'], expected: true },
      { input: ['(]'], expected: false },
      { input: ['([)]'], expected: false },
      { input: ['{[]}'], expected: true },
      { input: ['['], expected: false }
    ],
    hints: [
      'Initialize an empty stack: `const stack = [];`',
      'Map opening brackets to their corresponding closing brackets: `{ "(": ")", "{": "}", "[": "]" }`.',
      'When you see an opening bracket, push it onto `stack`. When you see a closing bracket, pop and ensure it matches.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Stack LIFO Structure Discovered',
      algorithmId: 'stack-queue',
      message: 'Stack & Queue Interactive Sandbox Unlocked!'
    }
  },
  {
    id: 'ch-bst-validate',
    zoneId: 'zone-6',
    title: 'Binary Tree Harmonizer',
    subtitle: 'Tree Data Structure',
    difficulty: 'Expert',
    xpReward: 300,
    timeLimit: 400,
    functionName: 'isValidBST',
    description: 'Given an array representation of a binary tree in level order (where `null` represents missing children), verify if it is a valid Binary Search Tree where left children < parent < right children.',
    concept: 'Tree Traversal & BST Properties',
    starterCode: `function isValidBST(arr) {
  // Check if level-order array forms a valid BST
  if (!arr || arr.length === 0) return true;
  
  function validate(index, min, max) {
    if (index >= arr.length || arr[index] === null) return true;
    const val = arr[index];
    if ((min !== null && val <= min) || (max !== null && val >= max)) return false;
    return validate(2 * index + 1, min, val) && validate(2 * index + 2, val, max);
  }
  
  return validate(0, null, null);
}
`,
    testCases: [
      { input: [[2, 1, 3]], expected: true },
      { input: [[5, 1, 4, null, null, 3, 6]], expected: false },
      { input: [[10, 5, 15, null, null, 6, 20]], expected: false },
      { input: [[8, 3, 10, 1, 6, null, 14]], expected: true }
    ],
    hints: [
      'For each node at index `i`, its left child is at `2*i + 1` and right child is at `2*i + 2`.',
      'All nodes in the left subtree must be strictly less than the root.',
      'All nodes in the right subtree must be strictly greater than the root.'
    ],
    unlocks: {
      type: 'discovery',
      name: 'Binary Search Tree Visualizer Discovered',
      algorithmId: 'bst-tree',
      message: 'Interactive Binary Search Tree Playground Unlocked!'
    }
  },

  // --- SECRET CHALLENGE (Easter Egg Discovery) ---
  {
    id: 'ch-secret-quantum-xor',
    zoneId: 'secret',
    title: 'Quantum XOR Obfuscator',
    subtitle: 'Hidden Secret Dimension',
    difficulty: 'Expert',
    xpReward: 500,
    timeLimit: 300,
    functionName: 'findSingleNumber',
    description: '⭐ SECRET DISCOVERY: Given a non-empty array of integers `nums`, every element appears exactly twice except for one unique element. Find that single element in linear time O(n) and O(1) extra space using Bitwise XOR.',
    concept: 'Bitwise XOR & Quantum Properties',
    starterCode: `function findSingleNumber(nums) {
  // Find the single unique number using bitwise XOR
  
}
`,
    testCases: [
      { input: [[2, 2, 1]], expected: 1 },
      { input: [[4, 1, 2, 1, 2]], expected: 4 },
      { input: [[1]], expected: 1 },
      { input: [[7, 3, 5, 4, 5, 3, 4]], expected: 7 }
    ],
    hints: [
      'Remember that `x ^ x === 0` and `x ^ 0 === x`.',
      'XOR is both commutative and associative.',
      'XOR-ing all elements together cancels all duplicates and leaves only the unique number: `return nums.reduce((acc, val) => acc ^ val, 0);`'
    ],
    unlocks: {
      type: 'discovery',
      name: 'The Master Key of Algorism',
      algorithmId: null,
      message: 'Secret Quantum Dimensions Unlocked! +500 XP Awarded!'
    }
  }
];

// Daily Challenge Definition
export const DAILY_CHALLENGE = {
  id: 'daily-missing-number',
  title: 'Daily Challenge: The Missing Anomaly',
  subtitle: 'Find the Missing Number in Sequence',
  difficulty: 'Medium',
  xpReward: 150,
  timeLimit: 240,
  functionName: 'findMissingNumber',
  description: 'Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array. Optimal solution uses Gauss summation formula: `sum = n * (n + 1) / 2`.',
  concept: 'Mathematical Summation & Array Scans',
  starterCode: `function findMissingNumber(nums) {
  // Find the single missing number from 0 to n
  const n = nums.length;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((acc, curr) => acc + curr, 0);
  return expectedSum - actualSum;
}
`,
  testCases: [
    { input: [[3, 0, 1]], expected: 2 },
    { input: [[0, 1]], expected: 2 },
    { input: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8 },
    { input: [[0]], expected: 1 }
  ],
  hints: [
    'The sum of numbers from `0` to `n` is given by `n * (n + 1) / 2`.',
    'Calculate the actual sum of the array elements using a loop or `reduce`.',
    'The missing number is simply `expectedSum - actualSum`.'
  ]
};
