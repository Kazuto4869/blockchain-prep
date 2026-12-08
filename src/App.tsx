import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { loadBanks, type Banks } from './data'
import { McqOptions } from './components'
import { translate } from './i18n'
import { useStorage } from './storage'
import { StudyFlashcards, StudyMcq, StudyWritten, type PageProps } from './study'
import { ExamAttempt, Results, Setup } from './exam'

const studyLinks = [
  ['/study/mcq', 'mcq', 'mcqIntro'],
  ['/study/written', 'written', 'writtenIntro'],
  ['/exam', 'mockExam', 'examIntro'],
] as const

const dashboardLinks = [
  ...studyLinks,
  ['/study/mcq/flashcards', 'flashcards', 'flashcardsIntro'],
] as const

function Dashboard({ bank, store: { state }, lang, t }: PageProps) {
  const date = new Date()
  const dateKey = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-')
  const dailyIndex = Array.from(dateKey).reduce((hash, char) =>
    (hash * 31 + char.charCodeAt(0)) % bank.mcq.questions.length, 0)
  const daily = bank.mcq.questions[dailyIndex]
  const completed = bank.mcq.questions.filter(q => state['mcq-progress'][q.id]?.selected)
  const correct = completed.filter(q => state['mcq-progress'][q.id].selected === q.correct_option).length
  const sessions = [...new Set(bank.mcq.questions.map(q => q.session))]
  const attempt = state['exam-attempt']
  const stats = [
    [t('answered'), completed.length + '/' + bank.mcq.questions.length],
    [t('correct'), correct],
    [t('incorrect'), completed.length - correct],
    [t('bookmarks'), state.bookmarks.length],
    [t('viewed'), Object.values(state['written-drafts']).filter(draft => draft.viewed).length + '/' + bank.written.questions.length],
  ] as const

  return <>
    <section className="hero">
      <div>
        <p className="meta">{t('counts')}</p>
        <h1>{t('hero')}</h1>
        <p className="hero-lede">{t('heroLede')}</p>
        <div className="entry-grid">{dashboardLinks.map(([path, label, description]) =>
          <Link className="entry" to={path} key={path}>
            <h2>{t(label)}</h2><p>{t(description)}</p><span className="entry-arrow" aria-hidden="true">↗</span>
          </Link>)}</div>
      </div>
      <section className="daily-question">
        <h2>{t('dailyQuestion')}</h2>
        <p className="meta">{t('session')} {daily.session} · {t('question')} {daily.number}</p>
        <p>{daily.question[lang]}</p>
        <McqOptions q={daily} order={daily.options.map(option => option.id)} selected={null} lang={lang} t={t} />
        <Link className="button primary" to={'/study/mcq?q=' + daily.id}>{t('answerDaily')}</Link>
      </section>
    </section>
    {attempt && <section className="panel resume">
      <h2>{t(attempt.submitted ? 'results' : 'active')}</h2>
      <Link className="button primary" to={attempt.submitted ? '/exam/results' : '/exam/attempt'}>{t(attempt.submitted ? 'results' : 'resume')}</Link>
    </section>}
    <section className="dashboard-progress">
      <h2>{t('progress')}</h2>
      {completed.length === 0 && <p><Link className="start-session" to="/study/mcq?session=1">{t('startSession')}</Link></p>}
      <dl className="stats">{stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <h3>{t('sessions')}</h3>
      <div className="session-grid">{sessions.map(session => {
        const count = completed.filter(q => q.session === session).length
        const total = bank.mcq.questions.filter(q => q.session === session).length
        return <label className="session" key={session}>
          <span>{t('session')} {session}</span><span>{count}/{total}</span><progress value={count} max={total} />
        </label>
      })}</div>
    </section>
    <p className="notice">{t('notice')} <Link to="/about">{t('about')}</Link></p>
  </>
}

function Workspace({ bank }: { bank: Banks }) {
  const store = useStorage(bank)
  const settings = store.state.settings
  const lang = settings.language
  const theme = settings.theme ?? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const t: PageProps['t'] = key => translate(lang, key)
  const props = { bank, store, lang, t }
  const [menu, setMenu] = useState(false)
  const [now, setNow] = useState(Date.now)
  const location = useLocation()
  const navigate = useNavigate()
  const attempt = store.state['exam-attempt']
  const active = !!attempt && !attempt.submitted
  const deadline = active && attempt.duration !== null ? attempt.startedAt + attempt.duration * 60_000 : null
  const seconds = deadline === null ? null : Math.max(0, Math.ceil((deadline - now) / 1000))

  useEffect(() => {
    // index.html applies the saved theme before first paint; this keeps it in sync afterwards
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#1a1917' : '#faf9f5')
  }, [theme])
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('appTitle')
  }, [lang, t])
  useEffect(() => {
    setMenu(false)
    window.scrollTo?.(0, 0)
  }, [location.pathname])
  useEffect(() => {
    if (!active) return
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = true }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [active])
  useEffect(() => {
    if (deadline === null) return
    const tick = () => setNow(Date.now())
    tick()
    const timer = window.setInterval(tick, 250)
    return () => window.clearInterval(timer)
  }, [deadline])
  useEffect(() => {
    if (attempt && !attempt.submitted && seconds === 0) {
      store.save('exam-attempt', { ...attempt, submitted: true })
      navigate('/exam/results', { replace: true })
    }
  }, [attempt, seconds, navigate, store])

  function reset() {
    if (!window.confirm(t('resetConfirm'))) return
    store.reset()
    setMenu(false)
  }
  return <>
    <a className="skip" href="#main" onClick={event => { event.preventDefault(); document.getElementById('main')?.focus() }}>{t('skip')}</a>
    <header className="top"><div className="top-inner">
      <Link className="wordmark" to="/">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path d="M13 2.5 23 8v10l-10 5.5L3 18V8L13 2.5ZM3 8l10 5.5L23 8m-10 5.5v10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg><span>Blockchain Prep</span>
      </Link>
      <button className="menu-button" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu(!menu)}>{t('menu')}</button>
      <nav id="site-nav" aria-label={t('menu')} data-open={menu}>
        <NavLink to="/" end onClick={() => setMenu(false)}>{t('home')}</NavLink>
        {studyLinks.map(([path, label]) => <NavLink to={path} key={path} onClick={() => setMenu(false)}>{t(label)}</NavLink>)}
        {/* Clears all study progress on this device (asks for confirmation first). */}
        <button type="button" className="nav-reset" onClick={reset}>{t('reset')}</button>
      </nav>
      <label className="language"><span className="sr-only">{t('language')}</span>
        <select value={lang} onChange={e => store.save('settings', { ...settings, language: e.target.value === 'en' ? 'en' : 'vi' })}>
          <option value="vi">VI</option><option value="en">EN</option>
        </select></label>
      <button type="button" className="theme-toggle" aria-pressed={theme === 'dark'}
        aria-label={t(theme === 'dark' ? 'themeToLight' : 'themeToDark')} title={t(theme === 'dark' ? 'themeToLight' : 'themeToDark')}
        onClick={() => store.save('settings', { ...settings, theme: theme === 'dark' ? 'light' : 'dark' })}>
        {theme === 'dark'
          ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>}
      </button>
    </div></header>
    <main id="main" tabIndex={-1} className="container">
      {store.damaged && <div className="notice" role="alert"><p>{t('corrupt')}</p><div className="actions">
        <button onClick={reset}>{t('reset')}</button><button onClick={store.dismiss}>{t('dismiss')}</button>
      </div></div>}
      {store.saveError && <p className="notice" role="alert">{t('saveError')}</p>}
      <Routes>
        <Route path="/" element={<Dashboard {...props} />} />
        <Route path="/study/mcq" element={<StudyMcq {...props} />} />
        <Route path="/study/mcq/flashcards" element={<StudyFlashcards {...props} />} />
        <Route path="/study/written" element={<StudyWritten {...props} />} />
        <Route path="/exam" element={<Setup {...props} />} />
        <Route path="/exam/attempt" element={<ExamAttempt {...props} seconds={seconds} />} />
        <Route path="/exam/results" element={<Results {...props} />} />
        <Route path="/about" element={<section className="narrow">
          <h1>{t('about')}</h1>
          <ul className="limits">{(['coverage', 'labLimit', 'unverifiedLimit', 'scanLimit', 'distractors', 'keys', 'rubricLimit', 'client', 'codeLimit'] as const)
            .map(key => <li key={key}>{t(key)}</li>)}</ul>
          <button onClick={reset}>{t('reset')}</button>
        </section>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    <footer><div className="container"><span>{t('local')}</span><Link to="/about">{t('about')}</Link></div></footer>
  </>
}

export default function App() {
  const [bank, setBank] = useState<Banks>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let mounted = true
    loadBanks().then(data => { if (mounted) setBank(data) }, () => { if (mounted) setFailed(true) })
    return () => { mounted = false }
  }, [])
  if (!bank) return <main className="container" aria-busy={!failed}>
    <h1>Blockchain Prep</h1>
    <p role={failed ? 'alert' : 'status'}>{translate('vi', failed ? 'loadError' : 'loading')}</p>
    {failed && <button onClick={() => window.location.reload()}>{translate('vi', 'reload')}</button>}
  </main>
  return <Workspace bank={bank} />
}

