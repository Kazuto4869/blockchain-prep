import { useState } from 'react'
import type { Banks, Exam, Lang, Mcq } from './data'
import config from './data/blockchain/config/exam_config.json'

export type Duration = 60 | 90 | 120 | null
export type Theme = 'light' | 'dark'
export type Settings = { language: Lang; theme?: Theme } // no theme saved = follow the OS setting
export type McqEntry = { option_order: string[]; selected: string | null; retry?: boolean }
export type Draft = { text: string; viewed: boolean; scores: Record<string, number> }
export type Attempt = {
  exam: Exam
  currentId: string
  answers: Record<string, string>
  responses: Record<string, string>
  flagged: string[]
  scores: Record<string, number>
  startedAt: number
  duration: Duration
  submitted: boolean
}

const defaults = {
  settings: { language: config.default_language as Lang } as Settings,
  'mcq-progress': {} as Record<string, McqEntry>,
  bookmarks: [] as string[],
  'wrong-questions': [] as string[],
  'written-drafts': {} as Record<string, Draft>,
  'exam-attempt': null as Attempt | null,
}
type State = typeof defaults
type Key = keyof State
const keys = Object.keys(defaults) as Key[]
export const storageKey = (key: Key) => 'blockchain-prep:v1:' + key
export const emptyDraft: Draft = { text: '', viewed: false, scores: {} }

const object = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v)
const ids = (v: unknown, check: (id: string) => boolean): v is string[] =>
  Array.isArray(v) && new Set(v).size === v.length && v.every(id => typeof id === 'string' && check(id))
const entries = (v: unknown, check: (id: string, value: unknown) => boolean) =>
  object(v) && Object.entries(v).every(([id, value]) => check(id, value))
const order = (v: unknown, q: Mcq) =>
  ids(v, id => q.options.some(option => option.id === id)) && v.length === q.options.length
const scores = (v: unknown, bank: Banks, id: string) => entries(v, (criterion, score) =>
  typeof score === 'number' && Number.isFinite(score) && score >= 0 &&
  !!bank.writtenById.get(id)?.rubric?.some(r => r.id === criterion && score <= r.max_points))

function validAttempt(value: unknown, bank: Banks) {
  if (value === null) return true
  if (!object(value) || !object(value.exam)) return false
  const { mcq, written, design } = value.exam
  if (!Array.isArray(mcq) || !Array.isArray(written) || !Array.isArray(design) ||
      mcq.length !== 40 || written.length !== 2 || design.length !== 1) return false
  if (!mcq.every(item => {
    const q = object(item) && typeof item.id === 'string' && bank.mcqById.get(item.id)
    return q && order(item.option_order, q)
  })) return false
  const writtenIn = (item: unknown, isDesign: boolean) => {
    if (!object(item) || typeof item.id !== 'string') return false
    const q = bank.writtenById.get(item.id)
    return !!q && (q.category === 'smart_contract_design') === isDesign
  }
  if (!written.every(item => writtenIn(item, false)) || !design.every(item => writtenIn(item, true))) return false
  const mcqIds = mcq.map(item => item.id)
  const responseIds = [...written, ...design].map(item => item.id)
  const allIds = [...mcqIds, ...responseIds]
  return new Set(allIds).size === 43 && allIds.includes(value.currentId) &&
    ids(value.flagged, id => allIds.includes(id)) &&
    entries(value.answers, (id, answer) => mcqIds.includes(id) && optionExists(bank, id, answer)) &&
    entries(value.responses, (id, response) => responseIds.includes(id) && typeof response === 'string') &&
    scores(value.scores, bank, design[0].id) && typeof value.submitted === 'boolean' &&
    typeof value.startedAt === 'number' && Number.isFinite(value.startedAt) && value.startedAt > 0 &&
    [null, 60, 90, 120].includes(value.duration as Duration)
}

function optionExists(bank: Banks, id: string, optionId: unknown) {
  return !!bank.mcqById.get(id)?.options.some(option => option.id === optionId)
}

function restore(bank: Banks) {
  const validators: Record<Key, (value: unknown) => boolean> = {
    settings: value => object(value) && (value.language === 'vi' || value.language === 'en') &&
      (value.theme === undefined || value.theme === 'light' || value.theme === 'dark'),
    'mcq-progress': value => entries(value, (id, entry) => {
      const q = bank.mcqById.get(id)
      return !!q && object(entry) && order(entry.option_order, q) &&
        (entry.selected === null || optionExists(bank, id, entry.selected)) &&
        (entry.retry === undefined || typeof entry.retry === 'boolean')
    }),
    bookmarks: value => ids(value, id => bank.mcqById.has(id)),
    'wrong-questions': value => ids(value, id => bank.mcqById.has(id)),
    'written-drafts': value => entries(value, (id, draft) => bank.writtenById.has(id) &&
      object(draft) && typeof draft.text === 'string' && typeof draft.viewed === 'boolean' &&
      scores(draft.scores, bank, id)),
    'exam-attempt': value => validAttempt(value, bank),
  }
  const state = { ...defaults }
  let damaged = false
  for (const key of keys) {
    try {
      const raw = localStorage.getItem(storageKey(key))
      if (raw === null) continue
      const value: unknown = JSON.parse(raw)
      if (validators[key](value)) Object.assign(state, { [key]: value })
      else damaged = true
    } catch {
      damaged = true
    }
  }
  return { state, damaged }
}

export function useStorage(bank: Banks) {
  const [initial] = useState(() => restore(bank))
  const [state, setState] = useState(initial.state)
  const [damaged, setDamaged] = useState(initial.damaged)
  const [saveError, setSaveError] = useState(false)

  function save<K extends Key>(key: K, value: State[K]) {
    setState(previous => ({ ...previous, [key]: value }))
    try {
      localStorage.setItem(storageKey(key), JSON.stringify(value))
    } catch {
      setSaveError(true)
    }
  }

  function reset() {
    setState({ ...defaults })
    setDamaged(false)
    try {
      for (const key of keys) localStorage.removeItem(storageKey(key))
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }

  return { state, save, reset, damaged, dismiss: () => setDamaged(false), saveError }
}
export type Storage = ReturnType<typeof useStorage>

