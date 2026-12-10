import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { HashRouter } from 'react-router-dom'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { McqOptions } from './components'
import { loadBanks, type Banks } from './data'
import { createExam, gradeDesignSelf, gradeMcq } from './data/blockchain/integration/exam.mjs'
import { translate } from './i18n'
import { storageKey, type Attempt } from './storage'

let bank: Banks
beforeAll(async () => {
  bank = await loadBanks()
})
beforeEach(() => {
  localStorage.clear()
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  if (!HTMLDialogElement.prototype.showModal) {
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value(this: HTMLDialogElement) { this.setAttribute('open', '') },
    })
  }
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function open(path: string) {
  window.location.hash = path
  return render(<HashRouter><App /></HashRouter>)
}

function setEnglish() {
  localStorage.setItem(storageKey('settings'), JSON.stringify({ language: 'en' }))
}

it('opens flashcards directly from the Vietnamese dashboard', async () => {
  open('/')
  const main = await screen.findByRole('main', { busy: false })
  fireEvent.click(await within(main).findByRole('link', { name: /^Flashcard/ }))
  expect(await screen.findByRole('heading', { name: 'Flashcard' })).toBeTruthy()
})

it('opens flashcards from the main navigation and marks it as the current page', async () => {
  setEnglish()
  open('/')
  const nav = within(await screen.findByRole('navigation'))
  fireEvent.click(nav.getByRole('link', { name: 'Flashcards' }))
  expect(await screen.findByRole('heading', { name: 'Flashcards' })).toBeTruthy()
  expect(nav.getByRole('link', { name: 'Flashcards' }).getAttribute('aria-current')).toBe('page')
  expect(nav.getByRole('link', { name: 'Multiple Choice' }).hasAttribute('aria-current')).toBe(false)
})

it('reviews MCQ flashcards by session without recording quiz answers', async () => {
  setEnglish()
  open('/study/mcq')
  const main = await screen.findByRole('main', { busy: false })
  fireEvent.click(within(main).getByRole('link', { name: 'Flashcards' }))
  await screen.findByRole('heading', { name: 'Flashcards' })

  fireEvent.change(screen.getByLabelText('Session'), { target: { value: '3' } })
  const [first, second] = bank.mcq.questions.filter(q => q.session === 3)
  expect(screen.getByRole('heading', { name: first.question.en })).toBeTruthy()
  expect(screen.queryByRole('heading', { name: 'Correct answer' })).toBeNull()

  fireEvent.click(screen.getByRole('button', { name: 'Show answer' }))
  const answer = first.options.find(option => option.id === first.correct_option)!
  expect(screen.getByRole('region', { name: 'Correct answer' }).textContent).toContain(answer.text.en)
  expect(screen.queryByRole('heading', { name: first.question.en })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Hide answer' }))
  expect(screen.getByRole('heading', { name: first.question.en })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Show answer' }))

  fireEvent.click(screen.getByRole('button', { name: /Next/ }))
  expect(screen.getByRole('heading', { name: second.question.en })).toBeTruthy()
  expect(screen.queryByRole('heading', { name: 'Correct answer' })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: /Previous/ }))
  expect(screen.getByRole('heading', { name: first.question.en })).toBeTruthy()
  expect(screen.queryByRole('heading', { name: 'Correct answer' })).toBeNull()
  const progress = JSON.parse(localStorage.getItem(storageKey('mcq-progress')) ?? '{}')
  expect(Object.values(progress)).toEqual([expect.objectContaining({ selected: null })])
})

function makeAttempt(): Attempt {
  const exam = createExam(bank.mcq, bank.written)
  return {
    exam, currentId: exam.mcq[0].id, answers: {}, responses: {}, flagged: [], scores: {},
    startedAt: Date.now(), duration: null, submitted: false,
  }
}

describe('question banks', () => {
  it('loads the original counts, IDs, categories and known source gaps', () => {
    const mcq = bank.mcq.questions
    const written = bank.written.questions
    expect(mcq).toHaveLength(556)
    expect(written).toHaveLength(62)
    expect(new Set([...mcq, ...written].map(q => q.id)).size).toBe(618)
    // full review against the course slides + lab worksheets: 552 checked, 4 not stated in the materials
    expect(mcq.some(q => q.source_status === 'needs_lab_confirmation')).toBe(false)
    expect(mcq.filter(q => q.source_status === 'verified_against_lab_material')).toHaveLength(552)
    expect(mcq.filter(q => q.source_status !== 'verified_against_lab_material').map(q => q.id))
      .toEqual(['S01-Q37', 'S04-Q46', 'S10-Q18', 'S11-Q04'])
    // every checked answer names its source, and no hedged 'not verified' answers remain
    expect(mcq.filter(q => q.source_status === 'verified_against_lab_material')
      .every(q => /Đã đối chiếu:/.test(q.answer_explanation.vi) && /Checked against:/.test(q.answer_explanation.en))).toBe(true)
    expect(mcq.some(q => /chưa xác minh/.test(q.options.find(o => o.id === q.correct_option)!.text.vi))).toBe(false)
    // all 50 Session 3 answers were checked against Session03.pdf; no unverified-scan answers remain
    expect(mcq.filter(q => q.session === 3).every(q => q.source_status === 'verified_against_lab_material')).toBe(true)
    expect(mcq.some(q => q.source_status === 'answer_guide_reference_scan_not_fully_verified')).toBe(false)
    expect(mcq.some(q => q.session === 2 || q.id === 'S12-Q46')).toBe(false)
    expect(['theory', 'application', 'smart_contract_design'].map(category =>
      written.filter(q => q.category === category).length)).toEqual([25, 25, 12])
  })

  it('mock exams can draw from the whole bank, including the formerly lab-flagged questions', () => {
    const former = new Set(['S01-Q11', 'S06-Q18', 'S06-Q24', 'S06-Q32', 'S06-Q40', 'S06-Q48', 'S09-Q47'])
    const seen = new Set<string>()
    for (let i = 0; i < 300; i++) createExam(bank.mcq, bank.written).mcq
      .forEach((q: { id: string }) => { if (former.has(q.id)) seen.add(q.id) })
    expect(seen.size).toBe(former.size)
  })

  it('setup screen hides the lab toggle when no question is unconfirmed', async () => {
    setEnglish()
    open('/exam')
    await screen.findByRole('button', { name: 'Start exam' })
    expect(screen.queryByLabelText('Include questions not yet checked against a lab')).toBeNull()
  })

  it('creates a 40+2+1 exam without duplicates (helper excludes lab questions when asked)', () => {
    const { exam } = makeAttempt()
    expect([exam.mcq.length, exam.written.length, exam.design.length]).toEqual([40, 2, 1])
    expect(new Set([...exam.mcq, ...exam.written, ...exam.design].map(q => q.id)).size).toBe(43)
    expect(exam.mcq.every(q => bank.mcqById.get(q.id)?.source_status !== 'needs_lab_confirmation')).toBe(true)
    expect(exam.written.every(q => ['theory', 'application'].includes(bank.writtenById.get(q.id)!.category))).toBe(true)
    expect(bank.writtenById.get(exam.design[0].id)?.category).toBe('smart_contract_design')
  })

  it.each([0, 1, 2, 3])('grades the option ID when the correct choice renders at position %i', position => {
    const q = bank.mcq.questions[0]
    const order = q.options.map(o => o.id).filter(id => id !== q.correct_option)
    order.splice(position, 0, q.correct_option)
    const answers: Record<string, string> = {}
    render(<McqOptions q={q} order={order} selected={null} choose={id => { answers[q.id] = id }}
      lang="en" t={key => translate('en', key)} />)
    fireEvent.click(screen.getAllByRole('button')[position])
    expect(answers[q.id]).toBe(q.correct_option)
    expect(gradeMcq({ mcq: [{ id: q.id, option_order: order }], written: [], design: [] }, answers, bank.mcq).correct).toBe(1)
  })

  it('uses six criteria worth 1.5 for each design question', () => {
    for (const q of bank.written.questions) {
      if (q.category !== 'smart_contract_design') {
        expect(q.rubric).toBeNull()
        expect(q.max_points).toBeNull()
        continue
      }
      expect(q.rubric).toHaveLength(6)
      const scores = Object.fromEntries(q.rubric!.map(r => [r.id, r.max_points]))
      expect(gradeDesignSelf(q, scores)).toEqual({ score: 1.5, max_points: 1.5 })
    }
  })
})

describe('review updates', () => {
  it('identifies the selected wrong option and the correct option after reveal', () => {
    const q = bank.mcq.questions[0]
    const selected = q.options.find(option => option.id !== q.correct_option)!
    const { container } = render(<McqOptions q={q} order={q.options.map(option => option.id)}
      selected={selected.id} reveal lang="en" t={key => translate('en', key)} />)
    expect(container.querySelector('.option[data-state="wrong"]')?.textContent).toContain(selected.text.en)
    expect(container.querySelector('.option[data-state="wrong"]')?.textContent).toContain('✕ Your choice')
    expect(container.querySelector('.option[data-state="correct"]')?.textContent).toContain('✓ Correct answer')
  })

  it('shows the same bank question and link when reopened on the same date', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 5, 9))
    setEnglish()
    const view = open('/')
    const link = await screen.findByRole('link', { name: 'Answer this question' })
    const href = link.getAttribute('href')!
    const id = new URLSearchParams(href.split('?')[1]).get('q')!
    const question = bank.mcqById.get(id)!
    expect(href).toBe('#/study/mcq?q=' + question.id)
    expect(screen.getByText(question.question.en)).toBeTruthy()
    expect(document.querySelectorAll('.daily-question .option')).toHaveLength(4)
    expect(document.querySelector('.daily-question [data-state]')).toBeNull()
    view.unmount()
    vi.setSystemTime(new Date(2026, 11, 5, 21))
    open('/')
    expect((await screen.findByRole('link', { name: 'Answer this question' })).getAttribute('href')).toBe(href)
  })

  it('filters Session 1 to 40 questions and keeps changes in the hash URL', async () => {
    setEnglish()
    open('/study/mcq?session=1')
    await waitFor(() => expect(document.querySelectorAll('.board-cell')).toHaveLength(40))
    const session = screen.getByLabelText('Session', { selector: 'select' })
    fireEvent.change(session, { target: { value: '3' } })
    expect(location.hash).toContain('session=3')
    await waitFor(() => expect(document.querySelectorAll('.board-cell')).toHaveLength(50))
  })

  it('question board jumps to a clicked question and hides answered ones in "Not done"', async () => {
    setEnglish()
    open('/study/mcq?session=1')
    const target = bank.mcq.questions.filter(q => q.session === 1)[9]
    fireEvent.click(await screen.findByRole('button', { name: `Session 1 · Question ${target.number} · Not done` }))
    await screen.findByRole('heading', { name: target.question.en })
    expect(location.hash).toContain('q=' + target.id)
    const option = document.querySelector<HTMLButtonElement>('.options .option')!
    fireEvent.click(option)
    const cell = await screen.findByRole('button', { name: new RegExp(`^Session 1 · Question ${target.number} · (Correct|Incorrect)$`) })
    expect(cell.getAttribute('data-state')).toMatch(/^(correct|wrong)$/)
    // the current question stays on the board; another question moves it off the "Not done" list
    fireEvent.click(screen.getByRole('button', { name: 'Session 1 · Question 1 · Not done' }))
    await waitFor(() => expect(screen.queryByRole('button', { name: new RegExp(`^Session 1 · Question ${target.number} · `) })).toBeNull())
    fireEvent.click(screen.getByRole('button', { name: 'All', pressed: false }))
    expect(screen.getByRole('button', { name: new RegExp(`^Session 1 · Question ${target.number} · (Correct|Incorrect)$`) })).toBeTruthy()
  })
})

describe('study and exam routes', () => {
  it('keeps MCQ order and selection across language changes and reload', async () => {
    const view = open('/study/mcq')
    const q = bank.mcq.questions[0]
    await screen.findByRole('heading', { name: q.question.vi })
    const option = await waitFor(() => {
      const button = document.querySelector<HTMLButtonElement>('.option')
      expect(button).toBeTruthy()
      return button!
    })
    fireEvent.click(option)
    const raw = localStorage.getItem(storageKey('mcq-progress'))!
    const saved = JSON.parse(raw)[q.id]
    expect(saved.selected).toBe(saved.option_order[0])
    expect(document.querySelectorAll('.analysis li')).toHaveLength(4)
    fireEvent.change(screen.getByRole('combobox', { name: 'Ngôn ngữ' }), { target: { value: 'en' } })
    expect(screen.getByRole('heading', { name: q.question.en })).toBeTruthy()
    expect(localStorage.getItem(storageKey('mcq-progress'))).toBe(raw)
    view.unmount()
    open(location.hash.slice(1))
    await screen.findByRole('heading', { name: q.question.en })
    const selected = document.querySelector('.option[data-selected=true]')
    expect(selected?.textContent).toContain(q.options.find(o => o.id === saved.selected)!.text.en)
    expect(selected?.querySelector('.letter')?.textContent).toBe('A')
  })

  it('keeps a written draft and reveals the design reference on request', async () => {
    setEnglish()
    const view = open('/study/written')
    fireEvent.change(await screen.findByLabelText('Category'), { target: { value: 'smart_contract_design' } })
    fireEvent.change(screen.getByLabelText('Your response'), { target: { value: 'My design' } })
    expect(screen.queryByRole('heading', { name: 'Model answer' })).toBeNull()
    expect(screen.getAllByRole('spinbutton')).toHaveLength(6)
    fireEvent.change(screen.getAllByRole('spinbutton')[0], { target: { value: '8' } })
    expect((screen.getAllByRole('spinbutton')[0] as HTMLInputElement).value).toBe('0.2')
    fireEvent.click(screen.getByRole('button', { name: 'Show reference answer' }))
    expect(screen.getByRole('heading', { name: 'Model answer' })).toBeTruthy()
    view.unmount()
    open('/study/written')
    fireEvent.change(await screen.findByLabelText('Category'), { target: { value: 'smart_contract_design' } })
    expect((screen.getByLabelText('Your response') as HTMLTextAreaElement).value).toBe('My design')
  })

  it('restores an attempt, hides solutions until submit, then reviews and retries a wrong answer', async () => {
    setEnglish()
    const attempt = makeAttempt()
    const id = attempt.currentId
    const q = bank.mcqById.get(id)!
    attempt.answers[id] = q.options.find(o => o.id !== q.correct_option)!.id
    attempt.flagged = [id]
    localStorage.setItem(storageKey('exam-attempt'), JSON.stringify(attempt))
    open('/exam/results')
    await screen.findByRole('heading', { name: q.question.en })
    expect(location.hash).toBe('#/exam/attempt')
    expect(screen.getByRole('button', { name: 'Question 1 · Answered · Marked for review' })).toBeTruthy()
    expect(document.querySelector('.option[aria-pressed=true]')?.textContent).toContain(q.options.find(o => o.id === attempt.answers[id])!.text.en)
    expect(document.querySelector('[data-state="correct"], [data-state="wrong"]')).toBeNull()
    expect(screen.queryByText('Analysis of each option')).toBeNull()
    expect(screen.queryByText('Correct answer')).toBeNull()
    expect(screen.queryByText('Model answer')).toBeNull()
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit' })[0])
    const dialog = screen.getByRole('dialog', { name: 'Confirm submission' })
    expect(within(dialog).getByText('42/43')).toBeTruthy()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Submit' }))
    expect(await screen.findByText('0/40')).toBeTruthy()
    expect(document.querySelectorAll('.review-row')).toHaveLength(40)
    expect(document.querySelectorAll('.analysis li')).toHaveLength(160)
    expect(document.querySelectorAll('.essay-result .reference')).toHaveLength(3)
    expect(screen.getAllByRole('spinbutton')).toHaveLength(6)
    fireEvent.click(screen.getByLabelText('Only incorrect answers'))
    expect(document.querySelectorAll('.review-row')).toHaveLength(1)
    fireEvent.click(screen.getByRole('button', { name: 'Retry incorrect answers' }))
    await screen.findByRole('heading', { name: q.question.en })
    expect(location.hash).toContain(id)
    expect(screen.queryByText('Analysis of each option')).toBeNull()
  })

  it('auto-submits an expired attempt after reload', async () => {
    setEnglish()
    const attempt = { ...makeAttempt(), duration: 60, startedAt: Date.now() - 3_601_000 }
    localStorage.setItem(storageKey('exam-attempt'), JSON.stringify(attempt))
    open('/exam/attempt')
    expect(await screen.findByText('0/40')).toBeTruthy()
    expect(JSON.parse(localStorage.getItem(storageKey('exam-attempt'))!).submitted).toBe(true)
  })

  it('falls back for invalid saved data and lets the user dismiss the notice', async () => {
    localStorage.setItem(storageKey('settings'), '{broken')
    localStorage.setItem(storageKey('bookmarks'), '["invalid"]')
    localStorage.setItem(storageKey('exam-attempt'), '{"exam":{"mcq":[]}}')
    open('/')
    const alert = await screen.findByRole('alert')
    fireEvent.click(within(alert).getByRole('button', { name: 'Đóng thông báo' }))
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull())
  })
})

it('resets only the chosen MCQ session after confirmation', async () => {
  setEnglish()
  const [first, second] = bank.mcq.questions.filter(q => q.session === 1)
  const other = bank.mcq.questions.find(q => q.session === 3)!
  const progress = Object.fromEntries([first, second, other].map(q => [q.id, {
    option_order: q.options.map(option => option.id), selected: q.options.find(option => option.id !== q.correct_option)!.id,
  }]))
  const original = {
    'mcq-progress': progress,
    bookmarks: [first.id, second.id, other.id],
    'wrong-questions': [first.id, second.id, other.id],
    'written-drafts': { [bank.written.questions[0].id]: { text: 'Draft', viewed: true, scores: {} } },
    'exam-attempt': { ...makeAttempt(), submitted: true },
    settings: { language: 'en' },
  } as const
  const keys = Object.keys(original) as (keyof typeof original)[]
  for (const key of keys) localStorage.setItem(storageKey(key), JSON.stringify(original[key]))

  open('/study/mcq')
  const button = await screen.findByRole<HTMLButtonElement>('button', { name: 'Reset this session' })
  expect(button.disabled).toBe(true)
  expect(screen.queryByRole('button', { name: 'Reset all questions' })).toBeNull()
  fireEvent.change(screen.getByLabelText('Session'), { target: { value: '1' } })
  expect(button.disabled).toBe(false)
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: first.id } })

  const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
  fireEvent.click(button)
  expect(confirm).toHaveBeenCalledWith(expect.stringContaining('Session 1'))
  for (const key of keys) expect(localStorage.getItem(storageKey(key))).toBe(JSON.stringify(original[key]))

  fireEvent.click(button)
  const saved = JSON.parse(localStorage.getItem(storageKey('mcq-progress'))!)
  expect(saved[first.id].selected).toBeNull()
  expect(saved[second.id]).toBeUndefined()
  expect(saved[other.id]).toEqual(progress[other.id])
  for (const key of ['bookmarks', 'wrong-questions'] as const) {
    expect(JSON.parse(localStorage.getItem(storageKey(key))!)).toEqual([other.id])
  }
  for (const key of ['written-drafts', 'exam-attempt', 'settings'] as const) {
    expect(localStorage.getItem(storageKey(key))).toBe(JSON.stringify(original[key]))
  }
})

describe('distractor quality', () => {
  it('S09-Q41 and S05-Q36 have no wrong option that also states the correct answer', () => {
    const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/[.;:,()]/g, ' ').replace(/\s+/g, ' ').trim()
    for (const id of ['S09-Q41', 'S05-Q36']) {
      const q = bank.mcqById.get(id)!
      const correct = norm(q.options.find(o => o.id === q.correct_option)!.text.vi)
      for (const o of q.options.filter(o => o.id !== q.correct_option)) {
        expect(norm(o.text.vi).includes(correct)).toBe(false)
      }
    }
  })
})

describe('rewritten distractors (Sessions 3–12)', () => {
  it('no question still borrows another question\'s answer as a wrong option', () => {
    const mcq = bank.mcq.questions
    expect(mcq.filter(q => q.session >= 3).every(q => q.editorial_status === 'authored_distractors_reviewed')).toBe(true)
    expect(mcq.some(q => q.options.some(o => o.id !== q.correct_option && /^Phương án này mô tả nội dung của câu/.test(o.analysis.vi)))).toBe(false)
    // every wrong option explains itself, in both languages
    for (const q of mcq.filter(q => q.session >= 3)) for (const o of q.options.filter(o => o.id !== q.correct_option)) {
      expect(o.analysis.vi.startsWith('Sai.')).toBe(true)
      expect(o.analysis.en.startsWith('Incorrect.')).toBe(true)
    }
  })

  it('wrong options are unique within each session and never equal the correct answer', () => {
    for (const session of [...new Set(bank.mcq.questions.map(q => q.session))]) {
      const qs = bank.mcq.questions.filter(q => q.session === session)
      const wrong = qs.flatMap(q => q.options.filter(o => o.id !== q.correct_option).map(o => o.text.vi.trim().toLowerCase()))
      expect(new Set(wrong).size).toBe(wrong.length)
      for (const q of qs) {
        const correct = q.options.find(o => o.id === q.correct_option)!.text.vi.trim().toLowerCase()
        expect(q.options.filter(o => o.id !== q.correct_option).some(o => o.text.vi.trim().toLowerCase() === correct)).toBe(false)
      }
    }
  })
})

describe('dark mode', () => {
  it('toggles from the top bar, is saved, and survives a language change', async () => {
    localStorage.setItem(storageKey('settings'), JSON.stringify({ language: 'vi', theme: 'light' }))
    open('/')
    const toDark = await screen.findByRole('button', { name: 'Chuyển sang chế độ tối' })
    expect(document.documentElement.dataset.theme).toBe('light')
    fireEvent.click(toDark)
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('dark'))
    expect(JSON.parse(localStorage.getItem(storageKey('settings'))!).theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'Chuyển sang chế độ sáng' }).getAttribute('aria-pressed')).toBe('true')

    fireEvent.change(screen.getByLabelText('Ngôn ngữ'), { target: { value: 'en' } })
    await screen.findByRole('button', { name: 'Switch to light mode' })
    expect(JSON.parse(localStorage.getItem(storageKey('settings'))!)).toEqual({ language: 'en', theme: 'dark' })
  })

  it('rejects an invalid saved theme instead of crashing', async () => {
    localStorage.setItem(storageKey('settings'), JSON.stringify({ language: 'vi', theme: 'purple' }))
    open('/')
    expect(await screen.findByRole('alert')).toBeTruthy()
  })
})
