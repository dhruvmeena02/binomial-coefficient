export interface AnimationStep {
  type: "cell" | "line";
  row?: number;
  col?: number;
  value?: number;
  lineNumber?: number;
}

export const generateDPSteps = (numRows: number): AnimationStep[] => {
  const steps: AnimationStep[] = [];
  
  
  steps.push({ type: "line", lineNumber: 1 });
  steps.push({ type: "line", lineNumber: 2 });
  
  for (let i = 0; i < numRows; i++) {
    steps.push({ type: "line", lineNumber: 4 });
    steps.push({ type: "line", lineNumber: 5 });
    
    for (let j = 0; j <= i; j++) {
      steps.push({ type: "line", lineNumber: 7 });
      
      if (j === 0 || j === i) {
        steps.push({ type: "line", lineNumber: 8 });
        steps.push({ type: "cell", row: i, col: j, value: 1 });
      } else {
        steps.push({ type: "line", lineNumber: 10 });
        const value = j; 
        steps.push({ type: "cell", row: i, col: j, value });
      }
    }
  }
  
  steps.push({ type: "line", lineNumber: 14 });
  return steps;
};

export const generateRecursiveSteps = (numRows: number): AnimationStep[] => {
  const steps: AnimationStep[] = [];
  const memo: number[][] = [];
  
  steps.push({ type: "line", lineNumber: 1 });
  
  const binomial = (n: number, k: number): number => {
    steps.push({ type: "line", lineNumber: 3 });
    
    if (k === 0 || k === n) {
      steps.push({ type: "line", lineNumber: 4 });
      steps.push({ type: "cell", row: n, col: k, value: 1 });
      return 1;
    }
    
    steps.push({ type: "line", lineNumber: 7 });
    
    if (!memo[n]) memo[n] = [];
    if (memo[n][k] !== undefined) {
      steps.push({ type: "line", lineNumber: 8 });
      return memo[n][k];
    }
    
    steps.push({ type: "line", lineNumber: 11 });
    const left = binomial(n - 1, k - 1);
    steps.push({ type: "line", lineNumber: 12 });
    const right = binomial(n - 1, k);
    
    steps.push({ type: "line", lineNumber: 13 });
    const result = left + right;
    memo[n][k] = result;
    
    steps.push({ type: "cell", row: n, col: k, value: result });
    
    return result;
  };
  
  for (let i = 0; i < numRows; i++) {
    for (let j = 0; j <= i; j++) {
      binomial(i, j);
    }
  }
  
  return steps;
};

export const dpCode = `function pascalTriangleDP(numRows) {
  const triangle = [];
  
  for (let i = 0; i < numRows; i++) {
    triangle[i] = [];
    
    for (let j = 0; j <= i; j++) {
      
      if (j === 0 || j === i) {
        triangle[i][j] = 1;
      } else {
        triangle[i][j] = triangle[i-1][j-1] + triangle[i-1][j];
      }
    }
  }
  
  return triangle;
}`;

export const recursiveCode = `function pascalTriangleRecursive(n, k, memo = {}) {
  
  if (k === 0 || k === n) {
    return 1;
  }
  
  const key = \`\${n},\${k}\`;
  if (memo[key] !== undefined) {
    return memo[key];
  }
  
  const left = pascalTriangle(n - 1, k - 1, memo);
  const right = pascalTriangle(n - 1, k, memo);
  memo[key] = left + right;
  
  return memo[key];
}`;
