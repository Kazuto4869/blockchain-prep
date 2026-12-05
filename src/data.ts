export type Lang = 'vi' | 'en'
export type Localized = Record<Lang, string>
export type Category = 'theory' | 'application' | 'smart_contract_design'

export interface Mcq {
  id: string
  session: number
  number: number
  question: Localized
  options: { id: string; text: Localized; analysis: Localized }[]
  correct_option: string
  answer_explanation: Localized
  source_status: string
  editorial_status: string
}

export interface Written {
  id: string
  number: number
  category: Category
  question: Localized
  model_answer: Localized
  max_points: number | null
  rubric: { id: string; criterion: Localized; max_points: number; reference_answer: Localized }[] | null
}

export type Ordered = { id: string; option_order: string[] }
export type Exam = { mcq: Ordered[]; written: { id: string }[]; design: { id: string }[] }
export type Bank<T> = { questions: T[] }

export async function loadBanks() {
  const [mcq, written] = await Promise.all([
    import('./data/blockchain/mcq/questions.json'),
    import('./data/blockchain/written/questions.json'),
  ])
  const multipleChoice: Bank<Mcq> = mcq.default
  const essays = written.default as Bank<Written>
  return {
    mcq: multipleChoice,
    written: essays,
    mcqById: new Map(multipleChoice.questions.map(question => [question.id, question])),
    writtenById: new Map(essays.questions.map(question => [question.id, question])),
  }
}
export type Banks = Awaited<ReturnType<typeof loadBanks>>

