/**
 * État de démonstration, stocké uniquement dans le navigateur
 * (localStorage). Aucune donnée personnelle, rien n'est envoyé.
 */
import { useSyncExternalStore } from 'react'

type State = {
  owned: string[]
  completed: Record<string, string[]> // slug -> lessonIds
  lastLesson: { slug: string; lessonId: string } | null
  orders: { id: string; slug: string; at: number }[]
}

const KEY = 'leo-drums-demo-v1'
const initial: State = {
  owned: ['drum-cover-starter'],
  completed: { 'drum-cover-starter': ['m1-l1', 'm1-l2'] },
  lastLesson: { slug: 'drum-cover-starter', lessonId: 'm1-l3' },
  orders: [],
}

const load = (): State => {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...JSON.parse(raw) } : initial
  } catch {
    return initial
  }
}

let state = load()
const listeners = new Set<() => void>()

const set = (next: Partial<State>) => {
  state = { ...state, ...next }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* stockage indisponible : on garde l'état en mémoire */
  }
  listeners.forEach((l) => l())
}

export const useStore = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
  )

export const actions = {
  purchase(slug: string) {
    const id = `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`
    set({
      owned: state.owned.includes(slug) ? state.owned : [...state.owned, slug],
      orders: [...state.orders, { id, slug, at: Date.now() }],
    })
    return id
  },
  toggleComplete(slug: string, lessonId: string) {
    const list = state.completed[slug] ?? []
    const next = list.includes(lessonId) ? list.filter((x) => x !== lessonId) : [...list, lessonId]
    set({ completed: { ...state.completed, [slug]: next } })
  },
  markComplete(slug: string, lessonId: string) {
    const list = state.completed[slug] ?? []
    if (!list.includes(lessonId)) set({ completed: { ...state.completed, [slug]: [...list, lessonId] } })
  },
  visit(slug: string, lessonId: string) {
    if (state.lastLesson?.slug === slug && state.lastLesson.lessonId === lessonId) return
    set({ lastLesson: { slug, lessonId } })
  },
  reset() {
    set(initial)
  },
}
