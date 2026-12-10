import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { shuffle } from './data/blockchain/integration/exam.mjs'
import { McqOptions, Pager, Prose, QuestionBoard, QuestionFlags, Reference, Rubric, Sidebar, type BoardState } from './components'
import type { Banks, Lang } from './data'
import { categoryKey, type T } from './i18n'
import { emptyDraft, type McqEntry, type Storage } from './storage'

export type PageProps = { bank: Banks; store: Storage; lang: Lang; t: T }

export function StudyMcq({ bank, store: { state, save }, lang, t }: PageProps) {
  const [params, setParams] = useSearchParams()
  const retryIds = params.get('retry')?.split(',')
  const sessions = [...new Set(bank.mcq.questions.map(q => q.session))]
  const sessionParam = params.get('session') ?? ''
  const session = sessions.some(value => String(value) === sessionParam) ? sessionParam : ''
  function setSession(value: string) {
    setKeepFeedback('')
    const nextParams = new URLSearchParams(params)
    if (value) nextParams.set('session', value)
    else nextParams.delete('session')
    setParams(nextParams, { replace: true })
  }
  const [search, setSearch] = useState('')
  const [wrong, setWrong] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [keepFeedback, setKeepFeedback] = useState('')
  const current = params.get('q') ?? retryIds?.[0] ?? ''
  function setCurrent(id: string) {
    setKeepFeedback('')
    const nextParams = new URLSearchParams(params)
    nextParams.set('q', id)
    setParams(nextParams, { replace: true })
  }
  const progress = state['mcq-progress']
  const wrongIds = state['wrong-questions']
  const bookmarks = state.bookmarks

  function resetSession() {
    if (!session || !window.confirm(t('resetSessionConfirm').replace('{session}', session))) return
    const sessionNumber = Number(session)
    const keep = (id: string) => bank.mcqById.get(id)?.session !== sessionNumber
    save('mcq-progress', Object.fromEntries(Object.entries(progress).filter(([id]) => keep(id))))
    save('wrong-questions', wrongIds.filter(keep))
    save('bookmarks', bookmarks.filter(keep))
    setKeepFeedback('')
  }

  const query = search.trim().normalize('NFC').toLowerCase()
  const questions = bank.mcq.questions.filter(q =>
    (!session || String(q.session) === session) &&
    (!query || [q.question.vi, q.question.en, q.id].some(value => value.normalize('NFC').toLowerCase().includes(query))) &&
    (!wrong || wrongIds.includes(q.id) || keepFeedback === q.id) && (!bookmarked || bookmarks.includes(q.id)) &&
    (!retryIds || retryIds.includes(q.id)))
  const q = questions.find(question => question.id === current) ?? questions[0]
  const index = q ? questions.indexOf(q) : -1
  const entry = q && progress[q.id]
  const previous = index > 0 ? () => setCurrent(questions[index - 1].id) : undefined
  const next = index >= 0 && index < questions.length - 1 ? () => setCurrent(questions[index + 1].id) : undefined

  useEffect(() => {
    if (q && !entry) save('mcq-progress', {
      ...progress,
      [q.id]: { option_order: shuffle(q.options.map(o => o.id)), selected: null },
    })
  }, [q, entry, progress, save])

  function update(value: McqEntry) {
    save('mcq-progress', { ...progress, [q.id]: value })
  }
  function choose(id: string) {
    if (!entry) return
    if (q.id !== current) setCurrent(q.id)
    if (wrong && id === q.correct_option) setKeepFeedback(q.id)
    update({ ...entry, selected: id, retry: false })
    const remaining = wrongIds.filter(value => value !== q.id)
    save('wrong-questions', id === q.correct_option ? remaining : [...remaining, q.id])
  }

  const selected = entry?.retry ? null : entry?.selected ?? null
  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey ||
          document.querySelector('dialog[open]') ||
          (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable]'))) return
      if (e.key === 'ArrowLeft' && previous) { e.preventDefault(); previous() }
      if (e.key === 'ArrowRight' && next) { e.preventDefault(); next() }
      const id = entry?.option_order['1234'.indexOf(e.key)]
      if (e.key.length === 1 && id && selected === null) { e.preventDefault(); choose(id) }
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  })

  return <>
    <div className="question-top">
      <h1>{t('mcq')}</h1>
      <Link className="button" to="/study/mcq/flashcards">{t('flashcards')}</Link>
    </div>
    <div className="split study-layout">
      <Sidebar title={t('filters')} className="filters">
        {retryIds && <button onClick={() => {
          const nextParams = new URLSearchParams(params)
          nextParams.delete('retry')
          setParams(nextParams)
        }}>{t('all')}</button>}
        <label>{t('session')}<select value={session} onChange={e => setSession(e.target.value)}>
          <option value="">{t('all')}</option>
          {sessions.map(value => <option key={value} value={value}>{t('session')} {value}</option>)}
        </select></label>
        <button type="button" className="session-reset" disabled={!session} onClick={resetSession}>{t('resetSession')}</button>
        <label>{t('search')}<input type="search" value={search} onChange={e => setSearch(e.target.value)} /></label>
        <label className="check"><input type="checkbox" checked={wrong} onChange={e => { setWrong(e.target.checked); setKeepFeedback('') }} />{t('onlyWrong')}</label>
        <label className="check"><input type="checkbox" checked={bookmarked} onChange={e => setBookmarked(e.target.checked)} />{t('onlyBookmarks')}</label>
        <small>{questions.length} / {bank.mcq.questions.length}</small>
      </Sidebar>
      <article className="reading">
        {!q ? <p>{t('empty')}</p> : <>
          <div className="question-top"><p className="meta">{t('session')} {q.session} · {t('question')} {q.number}</p>
            <button aria-pressed={bookmarks.includes(q.id)} onClick={() => save('bookmarks', bookmarks.includes(q.id)
              ? bookmarks.filter(id => id !== q.id) : [...bookmarks, q.id])}>
              {bookmarks.includes(q.id) ? t('unbookmark') : t('bookmark')}</button></div>
          <h2>{q.question[lang]}</h2>
          <QuestionFlags q={q} t={t} />
          {entry && <McqOptions q={q} order={entry.option_order} selected={selected} choose={choose} reveal={selected !== null} lang={lang} t={t} />}
          {entry && selected !== null && <button onClick={() => update({ ...entry, retry: true })}>{t('retry')}</button>}
          <p className="hint">{t('keyboard')}</p>
          <Pager previous={previous} next={next} t={t} />
        </>}
      </article>
      <QuestionBoard t={t} currentId={q?.id} pick={setCurrent} groups={sessions
        .map(value => ({
          key: String(value),
          title: t('session') + ' ' + value,
          items: questions.filter(item => item.session === value).map(item => {
            const done = progress[item.id]
            const pickedId = done && !done.retry ? done.selected : null
            const state: BoardState = !pickedId ? 'todo' : pickedId === item.correct_option ? 'correct' : 'wrong'
            return {
              id: item.id, label: String(item.number), state, bookmarked: bookmarks.includes(item.id),
              aria: `${t('session')} ${item.session} · ${t('question')} ${item.number} · ${t(state === 'todo' ? 'todo' : state === 'correct' ? 'correct' : 'incorrect')}`,
            }
          }),
        }))
        .filter(group => group.items.length)} />
    </div>
  </>
}

export function StudyFlashcards({ bank, lang, t }: PageProps) {
  const [session, setSession] = useState('')
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const sessions = [...new Set(bank.mcq.questions.map(q => q.session))]
  const cards = bank.mcq.questions.filter(q => !session || String(q.session) === session)
  const card = cards[index]

  function move(to: number) {
    setIndex(to)
    setRevealed(false)
  }

  return <section className="narrow flashcards">
    <div className="question-top">
      <h1>{t('flashcards')}</h1>
      <Link className="button" to="/study/mcq">← {t('backToMcq')}</Link>
    </div>
    <div className="actions">
      <label>{t('session')} <select value={session} onChange={event => {
        setSession(event.target.value)
        move(0)
      }}>
        <option value="">{t('all')}</option>
        {sessions.map(value => <option key={value} value={value}>{t('session')} {value}</option>)}
      </select></label>
    </div>
    {card ? <article className="panel reading">
      <div className="question-top">
        <p className="meta">{t('session')} {card.session} · {t('question')} {card.number}</p>
        <small>{index + 1} / {cards.length}</small>
      </div>
      <div className="flashcard-scene">
        <div className="flashcard-faces" data-revealed={revealed} key={card.id}>
          <div className="flashcard-face" aria-hidden={revealed} inert={revealed}>
            <h2>{card.question[lang]}</h2>
            <QuestionFlags q={card} t={t} />
          </div>
          <section className="flashcard-face flashcard-answer" id="flashcard-answer" aria-labelledby="flashcard-answer-title"
            aria-hidden={!revealed} inert={!revealed}>
            <h3 id="flashcard-answer-title">{t('correctAnswer')}</h3>
            <p><strong>{card.options.find(option => option.id === card.correct_option)?.text[lang]}</strong></p>
            <Prose>{card.answer_explanation[lang]}</Prose>
          </section>
        </div>
      </div>
      <button className="primary" aria-expanded={revealed} aria-controls="flashcard-answer" onClick={() => setRevealed(!revealed)}>
        {t(revealed ? 'hideFlashcardAnswer' : 'showFlashcardAnswer')}
      </button>
      <Pager previous={index > 0 ? () => move(index - 1) : undefined}
        next={index < cards.length - 1 ? () => move(index + 1) : undefined} t={t} />
    </article> : <p>{t('empty')}</p>}
  </section>
}

export function StudyWritten({ bank, store: { state, save }, lang, t }: PageProps) {
  const [category, setCategory] = useState('')
  const [current, setCurrent] = useState('')
  const [revealed, setRevealed] = useState('')
  const questions = bank.written.questions.filter(q => !category || q.category === category)
  const q = questions.find(question => question.id === current) ?? questions[0]
  const index = questions.indexOf(q)
  const drafts = state['written-drafts']
  const draft = drafts[q.id] ?? emptyDraft
  const update = (patch: Partial<typeof draft>) => save('written-drafts', { ...drafts, [q.id]: { ...draft, ...patch } })
  useEffect(() => {
    if (!draft.viewed) update({ viewed: true })
  })
  function move(id: string) { setCurrent(id); setRevealed('') }

  return <>
    <h1>{t('written')}</h1>
    <div className="split study-layout">
      <Sidebar title={t('filters')} className="filters">
        <label>{t('category')}<select value={category} onChange={e => { setCategory(e.target.value); move('') }}>
          <option value="">{t('all')}</option>
          {(['theory', 'application', 'smart_contract_design'] as const).map(value =>
            <option value={value} key={value}>{t(categoryKey(value))}</option>)}
        </select></label>
        <small>{questions.length} / {bank.written.questions.length}</small>
      </Sidebar>
      <article className="reading">
        <p className="meta">{t(categoryKey(q.category))}</p>
        <h2>{t('question')} {q.number}</h2>
        <Prose>{q.question[lang]}</Prose>
        <label>{t('draft')}<textarea value={draft.text} onChange={e => update({ text: e.target.value })} /></label>
        <button aria-expanded={revealed === q.id} onClick={() => setRevealed(revealed === q.id ? '' : q.id)}>
          {t(revealed === q.id ? 'hideAnswer' : 'showModel')}
        </button>
        {revealed === q.id && <Reference q={q} lang={lang} t={t} />}
        <Rubric q={q} scores={draft.scores} change={scores => update({ scores })} lang={lang} t={t} />
        <Pager previous={index > 0 ? () => move(questions[index - 1].id) : undefined}
          next={index < questions.length - 1 ? () => move(questions[index + 1].id) : undefined} t={t} />
      </article>
      <QuestionBoard t={t} currentId={q.id} pick={move} groups={(['theory', 'application', 'smart_contract_design'] as const)
        .map(value => ({
          key: value,
          title: t(categoryKey(value)),
          items: questions.filter(item => item.category === value).map(item => {
            const state: BoardState = drafts[item.id]?.text.trim() ? 'done' : 'todo'
            return { id: item.id, label: String(item.number), state,
              aria: `${t('question')} ${item.number} · ${t(state)}` }
          }),
        }))
        .filter(group => group.items.length)} />
    </div>
  </>
}

