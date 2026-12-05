// Data-only exam helper. Import JSON banks separately in your frontend.
export function shuffle(items, rng = Math.random) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sample(items, n, rng) {
  if (items.length < n) throw new Error(`Need ${n} eligible questions, found ${items.length}`);
  return shuffle(items, rng).slice(0, n);
}
// Only identifiers and option order are stored in the exam attempt.
// UI labels A–D are positional; option IDs remain stable across languages.
export function createExam(mcqBank, writtenBank, { includeLabFlags = false, rng = Math.random } = {}) {
  const eligible = mcqBank.questions.filter(q => includeLabFlags || q.source_status !== 'needs_lab_confirmation');
  const written = writtenBank.questions.filter(q => ['theory', 'application'].includes(q.category));
  const design = writtenBank.questions.filter(q => q.category === 'smart_contract_design');
  return {
    mcq: sample(eligible, 40, rng).map(q => ({ id: q.id, option_order: shuffle(q.options.map(o => o.id), rng) })),
    written: sample(written, 2, rng).map(q => ({ id: q.id })),
    design: sample(design, 1, rng).map(q => ({ id: q.id }))
  };
}
export function gradeMcq(exam, answers, mcqBank) {
  const index = new Map(mcqBank.questions.map(q => [q.id, q]));
  const details = exam.mcq.map(({ id }) => {
    const q = index.get(id);
    if (!q) throw new Error(`Missing question: ${id}`);
    const selected = answers[id] ?? null;
    if (selected !== null && !q.options.some(o => o.id === selected)) throw new Error(`Invalid option: ${id}`);
    return { id, selected, correct_option: q.correct_option, correct: selected === q.correct_option };
  });
  return { correct: details.filter(d => d.correct).length, total: details.length, unanswered: details.filter(d => d.selected === null).length, details };
}
// Score a design response manually, using the six official rubric maxima.
export function gradeDesignSelf(question, criterionScores) {
  if (question.category !== 'smart_contract_design' || !question.rubric) throw new Error('Expected a design question');
  if (Object.keys(criterionScores).length !== question.rubric.length) throw new Error('Provide exactly six rubric scores');
  let total = 0;
  for (const c of question.rubric) {
    const score = criterionScores[c.id];
    if (!Number.isFinite(score) || score < 0 || score > c.max_points) throw new Error(`Invalid score for ${c.id}`);
    total += score;
  }
  return { score: Number(total.toFixed(4)), max_points: question.max_points };
}
