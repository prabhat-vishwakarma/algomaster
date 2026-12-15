import fs from 'fs';
let s = fs.readFileSync('src/data/problems/index.ts', 'utf8');
const cut = s.indexOf('const manualDefs: Problem[] = defs.map');
if (cut > 0) s = s.substring(0, cut);
s = s.replace('export const problems: Problem[] = [', 'const manualSeed: Problem[] = [');
const tail = `
const manualDefs: Problem[] = defs.map((d, i) => ({
  id: 'p' + String(i + 6).padStart(3, '0'),
  slug: d.slug,
  title: d.title,
  topicSlugs: d.topicSlugs,
  patternSlugs: d.patternSlugs,
  difficulty: d.difficulty,
  statement: d.statement,
  examples: d.examples,
  constraints: d.constraints,
  hints: d.hints,
  explanation: d.explanation,
  cppSolution: d.cppSolution,
  timeComplexity: d.timeComplexity,
  spaceComplexity: d.spaceComplexity,
  externalLinks: d.leetcode ? [{ label: 'LeetCode', url: d.leetcode }] : [],
  isOriginalPractice: !!d.original,
}));

import { generatedProblems } from "./generated";

const seen = new Set<string>();
const merged: Problem[] = [];
for (const p of [...manualSeed, ...manualDefs, ...generatedProblems]) {
  if (seen.has(p.slug)) continue;
  seen.add(p.slug);
  merged.push(p);
}

export const problems: Problem[] = merged;
export const problemsBySlug: Record<string, Problem> = Object.fromEntries(problems.map(p => [p.slug, p]));
export const problemsById: Record<string, Problem> = Object.fromEntries(problems.map(p => [p.id, p]));
`;
fs.writeFileSync('src/data/problems/index.ts', s + tail);
console.log('ok');