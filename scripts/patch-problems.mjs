import fs from 'fs';
let t = fs.readFileSync('src/data/problems/generated.ts', 'utf8');
t = t.replaceAll('"timeComplexity":"See explanation"', '"timeComplexity":"O(n) typical (see approach)"');
t = t.replaceAll('"spaceComplexity":"See explanation"', '"spaceComplexity":"O(n) or O(1) depending on approach"');
t = t.replaceAll('See explanation","explanation"', 'See approach below","explanation"');
fs.writeFileSync('src/data/problems/generated.ts', t);
console.log('patched');