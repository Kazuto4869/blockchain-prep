import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { createExam, gradeMcq } from './data/blockchain/integration/exam.mjs'
import config from './data/blockchain/config/exam_config.json'
import { Confirm, McqOptions, Pager, Prose, QuestionFlags, Reference, Rubric, Sidebar } from './components'
import { categoryKey } from './i18n'
import type { PageProps } from './study'
import type { Attempt, Duration } from './storage'

export const answered = (attempt: Attempt, id: string) => Boolean(attempt.answers[id] || attempt.responses[id]?.trim())

export function Setup({ bank, store, t }: PageProps) {
  const [duration, setDuration] = useState<Duration>(config.exam.duration_minutes)
  // Lab-flagged questions are part of the tested bank by default (owner's choice); the toggle can still drop them.
  const [includeLabFlags, setInclude] = useState(true)
  const navigate = useNavigate()
  const active = store.state['exam-attempt'] && !store.state['exam-attempt'].submitted
  function start() {
    const exam = createExam(bank.mcq, bank.written, { includeLabFlags })
    store.save('exam-attempt', {
      exam, currentId: exam.mcq[0].id, answers: {}, responses: {}, flagged: [], scores: {},
      startedAt: Date.now(), duration, submitted: false,
    })
    navigate('/exam/attempt')
  }
  return <section className="narrow">
    <h1>{t('mockExam')}</h1>
    <p>{t('examIntro')}</p>
    {active ? <div className="panel"><h2>{t('active')}</h2><Link className="button primary" to="/exam/attempt">{t('resume')}</Link></div>
      : <div className="panel form">
        <label>{t('timer')}<select value={duration ?? ''} onChange={e => setDuration(e.target.value ? Number(e.target.value) as Duration : null)}>
          <option value="">{t('unlimited')}</option>
          {config.exam.duration_choices_minutes.filter(value => value !== null).map(value =>
            <option key={value} value={value}>{value} {t('minutes')}</option>)}
        </select></label>
        {/* Only shown while some MCQs are still unconfirmed against the lab handouts (currently none). */}
        {bank.mcq.questions.some(q => q.source_status === 'needs_lab_confirmation') &&
          <label className="check"><input type="checkbox" checked={includeLabFlags} onChange={e => setInclude(e.target.checked)} />{t('includeLab')}</label>}
        <button className="primary" onClick={start}>{t('start')}</button>
      </div>}
  </section>
}

export function ExamAttempt({ bank, store, lang, t, seconds }: PageProps & { seconds: number | null }) {
  const [confirm, setConfirm] = useState(false)
  const navigate = useNavigate()
  const attempt = store.state['exam-attempt']
  if (!attempt) return <Navigate to="/exam" replace />
  if (attempt.submitted) return <Navigate to="/exam/results" replace />
  if (seconds === 0) return null
  const items = [...attempt.exam.mcq, ...attempt.exam.written, ...attempt.exam.design]
  const index = items.findIndex(item => item.id === attempt.currentId)
  const id = attempt.currentId
  const mcq = bank.mcqById.get(id)
  const written = bank.writtenById.get(id)
  const isFlagged = attempt.flagged.includes(id)
  const update = (patch: Partial<Attempt>) => store.save('exam-attempt', { ...attempt, ...patch })
  const status = (questionId: string) => t(answered(attempt, questionId) ? 'answered' : 'unanswered') +
    (attempt.flagged.includes(questionId) ? ' · ' + t('marked') : '')
  const move = (target: number) => update({ currentId: items[target].id })
  const unanswered = items.filter(item => !answered(attempt, item.id)).length
  const time = seconds === null ? t('unlimited') :
    [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, '0')).join(':')

  return <>
    <div className="question-top"><h1>{t('mockExam')}</h1><p className="timer" aria-label={t('timer')}>{time}</p></div>
    <div className="split exam-layout">
      <Sidebar title={t('navigator')} className="exam-nav" openFrom={1024}>
        <div className="navigator">
          {items.map((item, position) => <button key={item.id}
            className={answered(attempt, item.id) ? 'answered' : ''}
            aria-current={item.id === id ? 'step' : undefined}
            aria-label={t('question') + ' ' + (position + 1) + ' · ' + status(item.id)}
            onClick={() => move(position)}>{position + 1}{attempt.flagged.includes(item.id) && <span className="nav-flag" aria-hidden="true">⚑</span>}</button>)}
        </div>
        <p className="legend">
          <span><i className="swatch answered" aria-hidden="true" />{t('answered')}</span>
          <span><i className="swatch" aria-hidden="true" />{t('unanswered')}</span>
          <span><i className="swatch" aria-hidden="true">⚑</i>{t('marked')}</span>
        </p>
        <button className="primary" onClick={() => setConfirm(true)}>{t('submit')}</button>
      </Sidebar>
      <article className="reading">
        <p className="meta">{t(mcq ? 'mcq' : categoryKey(written!.category))} · {t('question')} {index + 1}/{items.length}</p>
        {mcq && <><h2>{mcq.question[lang]}</h2><QuestionFlags q={mcq} t={t} />
          <McqOptions q={mcq} order={attempt.exam.mcq[index].option_order}
            selected={attempt.answers[id] ?? null} choose={option => update({ answers: { ...attempt.answers, [id]: option } })} lang={lang} t={t} /></>}
        {written && <><h2>{t('question')} {index + 1}</h2><Prose>{written.question[lang]}</Prose>
          <label>{t('draft')}<textarea value={attempt.responses[id] ?? ''}
            onChange={e => update({ responses: { ...attempt.responses, [id]: e.target.value } })} /></label></>}
        <div className="actions">
          <button aria-pressed={isFlagged} onClick={() => update({
            flagged: isFlagged ? attempt.flagged.filter(value => value !== id) : [...attempt.flagged, id],
          })}>{t(isFlagged ? 'marked' : 'review')}</button>
          <button className="primary mobile-submit" onClick={() => setConfirm(true)}>{t('submit')}</button>
        </div>
        <Pager previous={index > 0 ? () => move(index - 1) : undefined}
          next={index < items.length - 1 ? () => move(index + 1) : undefined} t={t} />
      </article>
    </div>
    {confirm && <Confirm label={t('confirm')} onClose={() => setConfirm(false)}>
      <h2>{t('confirm')}</h2><p>{t('unanswered')} <strong>{unanswered}/{items.length}</strong></p>
      <div className="actions"><button autoFocus onClick={() => setConfirm(false)}>{t('cancel')}</button>
        <button className="primary" onClick={() => { update({ submitted: true }); navigate('/exam/results', { replace: true }) }}>{t('submit')}</button></div>
    </Confirm>}
  </>
}

export function Results({ bank, store, lang, t }: PageProps) {
  const [onlyWrong, setOnlyWrong] = useState(false)
  const navigate = useNavigate()
  const attempt = store.state['exam-attempt']
  if (!attempt) return <Navigate to="/exam" replace />
  if (!attempt.submitted) return <Navigate to="/exam/attempt" replace />
  const grade = gradeMcq(attempt.exam, attempt.answers, bank.mcq)
  const orders = new Map(attempt.exam.mcq.map(item => [item.id, item.option_order]))
  const wrongIds = grade.details.filter(item => !item.correct && item.selected !== null).map(item => item.id)
  function retry() {
    const progress = { ...store.state['mcq-progress'] }
    for (const id of wrongIds) {
      if (progress[id]) progress[id] = { ...progress[id], retry: true }
    }
    store.save('mcq-progress', progress)
    navigate('/study/mcq?retry=' + wrongIds.join(','))
  }
  return <>
    <h1>{t('results')}</h1>
    <div className="panel score-panel">
      <div><h2>{t('mcq')}</h2><strong className="score">{grade.correct}/{grade.total}</strong></div>
      <dl className="score-counts">
        <div><dt>✓ {t('correct')}</dt><dd>{grade.correct}</dd></div>
        <div><dt>✕ {t('incorrect')}</dt><dd>{wrongIds.length}</dd></div>
        <div><dt>○ {t('blank')}</dt><dd>{grade.unanswered}</dd></div>
      </dl>
      <div className="actions"><Link className="button primary" to="/exam">{t('newExam')}</Link>
        <button disabled={!wrongIds.length} onClick={retry}>{t('retryWrong')}</button></div>
    </div>
    <section className="narrow results">
      <h2>{t('mcq')}</h2>
      <label className="check"><input type="checkbox" checked={onlyWrong} onChange={e => setOnlyWrong(e.target.checked)} />{t('onlyWrong')}</label>
      {onlyWrong && wrongIds.length === 0 && <p>{t('empty')}</p>}
      {grade.details.map((item, index) => {
        if (onlyWrong && (item.correct || item.selected === null)) return null
        const q = bank.mcqById.get(item.id)!
        const status = item.correct ? '✓ ' + t('correct') : item.selected ? '✕ ' + t('incorrect') : '○ ' + t('blank')
        return <details className="review-row" key={item.id}>
          <summary><span>{t('question')} {index + 1} · {q.question[lang]}</span>
            <span className="status-pill" data-state={item.correct ? 'correct' : item.selected ? 'wrong' : 'blank'}>{status}</span>
          </summary>
          <div className="review-body">
            <QuestionFlags q={q} t={t} />
            <McqOptions q={q} order={orders.get(q.id)!} selected={item.selected} reveal lang={lang} t={t} />
          </div>
        </details>
      })}
      <h2>{t('written')}</h2><p>{t('manualGrade')}</p>
      {[...attempt.exam.written, ...attempt.exam.design].map(({ id }) => {
        const q = bank.writtenById.get(id)!
        return <article className="panel essay-result" key={id}>
          <h3>{t(categoryKey(q.category))} · {t('question')} {q.number}</h3>
          <Prose>{q.question[lang]}</Prose>
          <h4>{t('draft')}</h4><p className="response">{attempt.responses[id]?.trim() ? attempt.responses[id] : t('noResponse')}</p>
          <details className="answer-toggle"><summary>{t('showModel')}</summary><Reference q={q} lang={lang} t={t} /></details>
          <Rubric q={q} scores={attempt.scores} change={scores => store.save('exam-attempt', { ...attempt, scores })}
            lang={lang} t={t} />
        </article>
      })}
    </section>
  </>
}

