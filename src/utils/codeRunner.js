// ==========================================================================
// AlgoSimple Safe Code Execution Sandbox & Test Runner
// ==========================================================================

export async function runChallengeCode(userCode, testCases, functionName) {
  const results = [];
  const logs = [];
  let allPassed = true;
  let executionError = null;

  // Custom console interceptor
  const customConsole = {
    log: (...args) => {
      logs.push(args.map(a => {
        try {
          return typeof a === 'object' ? JSON.stringify(a) : String(a);
        } catch {
          return String(a);
        }
      }).join(' '));
    },
    error: (...args) => {
      logs.push('[Error] ' + args.join(' '));
    },
    warn: (...args) => {
      logs.push('[Warn] ' + args.join(' '));
    }
  };

  try {
    // Build user sandbox function
    // Wrap code and extract the target function
    const wrappedCode = `
      "use strict";
      const console = customConsole;
      ${userCode}
      if (typeof ${functionName} !== 'function') {
        throw new Error('Function "${functionName}" is not defined or is not a function.');
      }
      return ${functionName};
    `;

    const evaluator = new Function('customConsole', wrappedCode);
    const targetFn = evaluator(customConsole);

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const start = performance.now();

      try {
        // Deep clone input to avoid mutation in subsequent test cases
        const clonedInputs = JSON.parse(JSON.stringify(tc.input));
        
        // Execute with timeout protection
        const actual = await Promise.race([
          Promise.resolve().then(() => targetFn(...clonedInputs)),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Time Limit Exceeded (5000ms)')), 5000)
          )
        ]);

        const duration = (performance.now() - start).toFixed(2);
        const passed = deepEqual(actual, tc.expected);

        if (!passed) allPassed = false;

        results.push({
          id: i + 1,
          input: tc.input,
          expected: tc.expected,
          actual: actual,
          passed: passed,
          duration: `${duration}ms`,
          hidden: tc.hidden || false
        });
      } catch (err) {
        allPassed = false;
        results.push({
          id: i + 1,
          input: tc.input,
          expected: tc.expected,
          actual: null,
          error: err.message,
          passed: false,
          duration: '0ms',
          hidden: tc.hidden || false
        });
      }
    }
  } catch (err) {
    executionError = err.message;
    allPassed = false;
  }

  return {
    passed: allPassed && results.length > 0 && !executionError,
    results,
    logs,
    error: executionError
  };
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return a === b;
  
  if (typeof a !== typeof b) return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }

  if (typeof a === 'object') {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (let key of keysA) {
      if (!keysB.includes(key) || !deepEqual(a[key], b[key])) return false;
    }
    return true;
  }

  return false;
}
