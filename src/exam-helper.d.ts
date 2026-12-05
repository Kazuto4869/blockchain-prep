declare module '*integration/exam.mjs' {
  import type { Bank, Exam, Mcq, Written } from './data'
  export function shuffle<T>(items: T[], rng?: () => number): T[]
  export function createExam(mcq: Bank<Mcq>, written: Bank<Written>, options?: {
    includeLabFlags?: boolean
    rng?: () => number
  }): Exam
  export function gradeMcq(exam: Exam, answers: Record<string, string>, mcq: Bank<Mcq>): {
    correct: number
    total: number
    unanswered: number
    details: { id: string; selected: string | null; correct_option: string; correct: boolean }[]
  }
  export function gradeDesignSelf(question: Written, scores: Record<string, number>): {
    score: number
    max_points: number
  }
}
