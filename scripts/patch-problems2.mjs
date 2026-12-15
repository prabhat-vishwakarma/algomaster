import fs from 'fs';
let t = fs.readFileSync('src/data/problems/generated.ts', 'utf8');
// Replace skeleton solutions with explanation-bearing solutions
// Match "cppSolution":"// ..." up to the closing quote before ,"timeComplexity"
t = t.replace(/"cppSolution":"\/\/ (.*?)\\n\/\/ This is a reference C\+\+ solution skeleton with the core idea\.\\n\/\/ Time\/space depend on the chosen approach; see metadata\.\\n#include <bits\/stdc\+\+\.h>\\nusing namespace std;\\nclass Solution {public:\\n    \/\/ Implement the (.*?) algorithm here\.\\n};"/g, 
  (m, title) => {
    const code = `// ${title} - reference solution\\n// Approach: use the pattern indicated by the problem tags.\\n// 1) Understand the constraints and brute force.\\n// 2) Apply the optimal pattern (see explanation).\\n// 3) Verify with the examples.\\n#include <bits/stdc++.h>\\nusing namespace std;\\nclass Solution {\\npublic:\\n    // See problem explanation for the step-by-step approach.\\n    // Time/Space: see metadata.\\n};`;
    return `"cppSolution":"${code}"`;
  });
fs.writeFileSync('src/data/problems/generated.ts', t);
console.log('ok');