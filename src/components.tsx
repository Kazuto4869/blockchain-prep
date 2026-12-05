import { useEffect, useRef, useState, type ReactNode } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Lang, Mcq, Written } from './data'
import type { T } from './i18n'
import { gradeDesignSelf } from './data/blockchain/integration/exam.mjs'

export function Prose({ children }: { children: string }) {
  return <div className="prose"><Markdown remarkPlugins={[remarkGfm]} skipHtml>{children}</Markdown></div>
}

export function McqOptions({ q, order, selected, choose, reveal = false, lang, t }: {
  q: Mcq; order: string[]; selected: string | null; choose?: (id: string) => void
  reveal?: boolean; lang: Lang; t: T
}) {
  const options = order.map(id => q.options.find(option => option.id === id)!)
  const label = (index: number) => 'ABCD'[index]
  return <>
    <ol className="options">
      {options.map((option, index) => {
        const picked = option.id === selected
        const state = reveal ? option.id === q.correct_option ? 'correct' : picked ? 'wrong' : 'muted' : undefined
        const note = state === 'correct' ? '✓ ' + t(picked ? 'pickedCorrect' : 'correctAnswer')
          : picked ? (reveal ? '✕ ' + t('yourChoice') : t('selected')) : null
        const content = <><span className="letter">{label(index)}</span><span>{option.text[lang]}</span>
          {note && <small>{note}</small>}</>
        return <li key={option.id}>
          {choose && !reveal
            ? <button className="option" aria-pressed={option.id === selected} onClick={() => choose(option.id)}>{content}</button>
            : <div className="option" data-selected={option.id === selected} data-state={state}>{content}</div>}
        </li>
      })}
    </ol>
    {reveal && <section className="feedback" aria-label={t('explanation')}>
      <p role="status" className="status-pill" data-state={selected === q.correct_option ? 'correct' : selected ? 'wrong' : 'blank'}>
        {selected === q.correct_option ? '✓ ' + t('correct') : selected ? '✕ ' + t('incorrect') : '○ ' + t('blank')}
      </p>
      <h3>{t('correctAnswer')} · {label(order.indexOf(q.correct_option))}</h3>
      <Prose>{q.answer_explanation[lang]}</Prose>
      <h3>{t('optionAnalysis')}</h3>
      <ol className="analysis">{options.map((option, index) =>
        <li key={option.id}><strong>{label(index)}.</strong> {option.analysis[lang]}</li>)}</ol>
    </section>}
  </>
}

export function QuestionFlags({ q, t }: { q: Mcq; t: T }) {
  return <div className="badges">
    {q.source_status === 'needs_lab_confirmation' && <span className="badge warning">{t('flagged')}</span>}
    {q.source_status === 'verified_against_lab_material' && <span className="badge verified">✓ {t('labVerified')}</span>}
    {[q.source_status, q.editorial_status].includes('answer_guide_reference_scan_not_fully_verified') &&
      <span className="badge">{t('referenceFlag')}</span>}
  </div>
}

export function Pager({ previous, next, t }: { previous?: () => void; next?: () => void; t: T }) {
  return <div className="actions pager">
    <button disabled={!previous} onClick={previous}>← {t('previous')}</button>
    <button disabled={!next} onClick={next}>{t('next')} →</button>
  </div>
}

/** Collapsible panel: open on wide screens (>= openFrom px), a closed drawer on phones. */
export function Sidebar({ title, children, className = '', openFrom = 768 }: {
  title: ReactNode; children: ReactNode; className?: string; openFrom?: number
}) {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const desktop = window.matchMedia?.(`(min-width: ${openFrom}px)`)
    if (!desktop) return
    const update = () => { if (ref.current) ref.current.open = desktop.matches }
    update()
    desktop.addEventListener('change', update)
    return () => desktop.removeEventListener('change', update)
  }, [openFrom])
  return <aside className={('sidebar ' + className).trim()}><details ref={ref} open>
    <summary>{title}</summary><div className="sidebar-body">{children}</div>
  </details></aside>
}

export type BoardState = 'todo' | 'correct' | 'wrong' | 'done'
export type BoardItem = { id: string; label: string; state: BoardState; bookmarked?: boolean; aria: string }
export type BoardGroup = { key: string; title: string; items: BoardItem[] }

/**
 * Question board shown to the right of the question: one numbered box per question,
 * grouped (by session or category). By default it lists only the questions not done yet
 * (the current question always stays visible); clicking a box jumps to that question.
 */
export function QuestionBoard({ groups, currentId, pick, t }: {
  groups: BoardGroup[]; currentId?: string; pick: (id: string) => void; t: T
}) {
  const [mode, setMode] = useState<'todo' | 'all'>('todo')
  const scroller = useRef<HTMLDivElement>(null)
  // Keep the current question's box in view inside the board (without scrolling the page).
  useEffect(() => {
    const box = scroller.current
    const cell = box?.querySelector<HTMLElement>('[aria-current]')
    if (!box || !cell) return
    const top = cell.offsetTop // .board-scroll is position:relative, so this is relative to it
    if (top < box.scrollTop || top + cell.offsetHeight > box.scrollTop + box.clientHeight)
      box.scrollTop = top - box.clientHeight / 2 + cell.offsetHeight / 2
  }, [currentId, mode])
  const all = groups.flatMap(group => group.items)
  const remaining = all.filter(item => item.state === 'todo').length
  const shown = groups
    .map(group => ({ ...group, items: group.items.filter(item => mode === 'all' || item.state === 'todo' || item.id === currentId) }))
    .filter(group => group.items.length)
  const title = <>{t('board')} <span className="board-count">{t('remaining')} {remaining}/{all.length}</span></>
  return <Sidebar title={title} className="board" openFrom={1024}>
    <div className="segmented" role="group" aria-label={t('board')}>
      <button aria-pressed={mode === 'todo'} onClick={() => setMode('todo')}>{t('todo')}</button>
      <button aria-pressed={mode === 'all'} onClick={() => setMode('all')}>{t('all')}</button>
    </div>
    <div className="board-scroll" ref={scroller}>
      {remaining === 0 && mode === 'todo' && <p className="hint">{t('boardDone')}</p>}
      {shown.map(group => <section className="board-group" key={group.key}>
        <h3>{group.title}</h3>
        <div className="board-grid">
          {group.items.map(item => <button key={item.id} className="board-cell" data-state={item.state}
            aria-current={item.id === currentId ? 'true' : undefined} aria-label={item.aria} title={item.aria}
            onClick={() => pick(item.id)}>
            {item.label}{item.bookmarked && <span className="cell-dot" aria-hidden="true" />}
          </button>)}
        </div>
      </section>)}
    </div>
    <p className="legend">
      <span><i className="swatch" aria-hidden="true" />{t('todo')}</span>
      <span><i className="swatch" data-state="correct" aria-hidden="true" />{t('correct')}</span>
      <span><i className="swatch" data-state="wrong" aria-hidden="true" />{t('incorrect')}</span>
      <span><i className="swatch" data-state="done" aria-hidden="true" />{t('done')}</span>
    </p>
  </Sidebar>
}

export function Reference({ q, lang, t }: { q: Written; lang: Lang; t: T }) {
  return <section className="reference">
    <h3>{t('modelAnswer')}</h3>
    <Prose>{q.model_answer[lang]}</Prose>
  </section>
}

export function Rubric({ q, scores, change, lang, t }: {
  q: Written; scores: Record<string, number>; change: (scores: Record<string, number>) => void; lang: Lang; t: T
}) {
  if (!q.rubric) return null
  const values = Object.fromEntries(q.rubric.map(r => [r.id, scores[r.id] ?? 0]))
  const total = gradeDesignSelf(q, values)
  return <section className="rubric">
    <h3>{t('rubric')}</h3>
    {q.rubric.map(r => <label className="criterion" key={r.id}>
      <span>{r.criterion[lang]} <small>{t('max')} {r.max_points}</small></span>
      <input type="number" min="0" max={r.max_points} step="0.25" value={values[r.id]}
        onChange={e => change({ ...values, [r.id]: Math.max(0, Math.min(r.max_points, e.target.valueAsNumber || 0)) })} />
    </label>)}
    <output>{t('selfTotal')} <strong>{total.score}/{total.max_points}</strong></output>
  </section>
}

export function Confirm({ label, children, onClose }: { label: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} aria-label={label} onCancel={onClose}>{children}</dialog>
}

