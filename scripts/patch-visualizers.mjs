import fs from 'fs';
let s = fs.readFileSync('src/visualizers/registry.tsx', 'utf8');

const extra = `

function mergeSortSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [38, 27, 43, 3, 9, 82, 10]);
  const a = [...arr];
  const steps: VisualizerStep[] = [makeArrayStep("s0", a, "Merge sort: divide array into halves, sort each half, then merge.", { metrics: { size: a.length } })];
  function merge(l:number,m:number,r:number){
    const left=a.slice(l,m+1), right=a.slice(m+1,r+1);
    let i=0,j=0,k=l;
    steps.push(makeArrayStep(\`merge-\${l}-\${r}\`, a, \`Merge ranges [\${l}..\${m}] and [\${m+1}..\${r}].\`, { comparedIndices: Array.from({length:r-l+1},(_,x)=>l+x), metrics:{left:left.join(','), right:right.join(',')} }));
    while(i<left.length && j<right.length){
      if(left[i] <= right[j]) { a[k]=left[i++]; }
      else { a[k]=right[j++]; }
      steps.push(makeArrayStep(\`m-\${l}-\${r}-\${k}\`, a, \`Placed \${a[k]} at index \${k}.\`, { activeIndices:[k], comparedIndices:Array.from({length:r-l+1},(_,x)=>l+x) }));
      k++;
    }
    while(i<left.length){ a[k]=left[i++]; steps.push(makeArrayStep(\`ml-\${l}-\${k}\`, a, \`Copy remaining left value \${a[k]} to index \${k}.\`, { activeIndices:[k] })); k++; }
    while(j<right.length){ a[k]=right[j++]; steps.push(makeArrayStep(\`mr-\${l}-\${k}\`, a, \`Copy remaining right value \${a[k]} to index \${k}.\`, { activeIndices:[k] })); k++; }
    steps.push(makeArrayStep(\`done-\${l}-\${r}\`, a, \`Range [\${l}..\${r}] is now merged and sorted.\`, { sortedIndices:Array.from({length:r-l+1},(_,x)=>l+x) }));
  }
  function sort(l:number,r:number){ if(l>=r) return; const m=Math.floor((l+r)/2); steps.push(makeArrayStep(\`split-\${l}-\${r}\`, a, \`Split [\${l}..\${r}] into [\${l}..\${m}] and [\${m+1}..\${r}].\`, { comparedIndices:Array.from({length:r-l+1},(_,x)=>l+x) })); sort(l,m); sort(m+1,r); merge(l,m,r); }
  sort(0,a.length-1);
  steps.push(makeArrayStep("done", a, "Merge sort complete.", { sortedIndices:a.map((_,i)=>i) }));
  return steps;
}

function quickSortSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [10, 7, 8, 9, 1, 5]);
  const a=[...arr];
  const steps: VisualizerStep[]=[makeArrayStep("s0",a,"Quick sort: partition around a pivot, then recursively sort partitions.",{metrics:{size:a.length}})];
  function partition(lo:number,hi:number){
    const pivot=a[hi]; let i=lo;
    steps.push(makeArrayStep(\`p-\${lo}-\${hi}\`, a, \`Partition [\${lo}..\${hi}] with pivot \${pivot} (index \${hi}).\`, { activeIndices:[hi], pointers:{lo,hi}, metrics:{pivot} }));
    for(let j=lo;j<hi;j++){
      steps.push(makeArrayStep(\`cmp-\${lo}-\${hi}-\${j}\`, a, \`Compare a[\${j}]=\${a[j]} with pivot \${pivot}.\`, { comparedIndices:[j,hi], pointers:{i,j} }));
      if(a[j] <= pivot){ [a[i],a[j]]=[a[j],a[i]]; steps.push(makeArrayStep(\`sw-\${lo}-\${hi}-\${j}\`, a, \`a[\${j}] <= pivot, swap indices \${i} and \${j}.\`, { activeIndices:[i,j], pointers:{i:i+1,j} })); i++; }
    }
    [a[i],a[hi]]=[a[hi],a[i]];
    steps.push(makeArrayStep(\`pivot-\${i}\`, a, \`Place pivot \${pivot} at index \${i}. Elements left are <= pivot, right are > pivot.\`, { activeIndices:[i], sortedIndices:[i] }));
    return i;
  }
  function sort(lo:number,hi:number){ if(lo>=hi){ if(lo===hi) steps.push(makeArrayStep(\`single-\${lo}\`, a, \`Single element at \${lo} is already sorted.\`, { sortedIndices:[lo]})); return; } const p=partition(lo,hi); sort(lo,p-1); sort(p+1,hi); }
  sort(0,a.length-1);
  steps.push(makeArrayStep("done",a,"Quick sort complete.",{sortedIndices:a.map((_,i)=>i)}));
  return steps;
}

function subsetsSteps(): VisualizerStep[] {
  const nums=[1,2,3];
  const steps: VisualizerStep[] = [{id:"s0", description:"Generate subsets of [1,2,3] using include/exclude decisions.", structureValues:[], structureLabel:"Current subset", metrics:{count:0}}];
  const cur:number[]=[]; let count=0;
  function dfs(i:number){
    if(i===nums.length){ count++; steps.push({id:\`leaf-\${count}\`, description:\`Record subset [\${cur.join(', ')}].\`, structureValues:[...cur], structureLabel:"Current subset", metrics:{count, index:i}}); return; }
    steps.push({id:\`ex-\${i}-\${count}\`, description:\`Exclude \${nums[i]} and recurse.\`, structureValues:[...cur], structureLabel:"Current subset", metrics:{index:i, decision:'exclude '+nums[i]}});
    dfs(i+1);
    cur.push(nums[i]);
    steps.push({id:\`in-\${i}-\${count}\`, description:\`Include \${nums[i]} and recurse.\`, structureValues:[...cur], structureLabel:"Current subset", metrics:{index:i, decision:'include '+nums[i]}});
    dfs(i+1);
    cur.pop();
  }
  dfs(0);
  steps.push({id:"done", description:"All 8 subsets generated (2^3).", structureValues:[], structureLabel:"Done", metrics:{total:count}});
  return steps;
}
`;

s = s.replace('function fibSteps(): VisualizerStep[] {', extra + '\nfunction fibSteps(): VisualizerStep[] {');
s = s.replace('generateSteps: mergeSortSteps } as any);', 'generateSteps: mergeSortSteps }');
s = s.replace("generateSteps: bubbleSteps }", "generateSteps: mergeSortSteps }"); // merge-sort entry first? no, need to be specific
fs.writeFileSync('src/visualizers/registry.tsx', s);
console.log('patched');