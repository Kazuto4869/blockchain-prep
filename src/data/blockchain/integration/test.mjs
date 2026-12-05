import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createExam, gradeMcq, gradeDesignSelf } from './exam.mjs';
const load = rel => JSON.parse(fs.readFileSync(new URL(rel, import.meta.url), 'utf8'));
const m = load('../mcq/questions.json'), w = load('../written/questions.json');
const mi = new Map(m.questions.map(q=>[q.id,q])), wi = new Map(w.questions.map(q=>[q.id,q]));
assert.equal(mi.size, 556); assert.equal(wi.size, 62);
for (let i=0; i<100; i++) {
 const e = createExam(m,w);
 assert.equal(e.mcq.length,40); assert.equal(e.written.length,2); assert.equal(e.design.length,1);
 assert.equal(new Set(e.mcq.map(x=>x.id)).size,40);
 assert.equal(new Set(e.written.map(x=>x.id)).size,2);
 for (const item of e.mcq) { assert.equal(new Set(item.option_order).size,4); assert.notEqual(mi.get(item.id).source_status,'needs_lab_confirmation'); }
 for (const item of e.written) assert.ok(['theory','application'].includes(wi.get(item.id).category));
 const d=wi.get(e.design[0].id); assert.equal(d.category,'smart_contract_design');
 const ans = Object.fromEntries(e.mcq.map(x=>[x.id,mi.get(x.id).correct_option]));
 assert.equal(gradeMcq(e,ans,m).correct,40); assert.equal(gradeMcq(e,{},m).unanswered,40);
 assert.equal(gradeDesignSelf(d,Object.fromEntries(d.rubric.map(r=>[r.id,r.max_points]))).score,1.5);
}
console.log('PASS: 100 mock exams; counts, uniqueness, option shuffling, lab exclusion, MCQ and design scoring.');
