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

/**
 * Relit l'état sauvegardé en validant chaque champ : une valeur modifiée
 * à la main dans le navigateur ne doit jamais faire planter le site.
 */
const VALID_SLUGS = new Set(['drum-cover-starter', 'play-like-leo', 'drum-cover-system'])
const isId = (v: unknown): v is string => typeof v === 'string' && /^[a-z0-9-]{1,40}$/.test(v)

const load = (): State => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (!raw || typeof raw !== 'object') return initial
    const owned = Array.isArray(raw.owned) ? raw.owned.filter((s: unknown) => isId(s) && VALID_SLUGS.has(s)) : initial.owned
    const completed: State['completed'] = {}
    if (raw.completed && typeof raw.completed === 'object') {
      for (const slug of VALID_SLUGS) {
        const list = raw.completed[slug]
        if (Array.isArray(list)) completed[slug] = list.filter(isId).slice(0, 200)
      }
    }
    const ll = raw.lastLesson
    const lastLesson = ll && isId(ll.slug) && VALID_SLUGS.has(ll.slug) && isId(ll.lessonId) ? { slug: ll.slug, lessonId: ll.lessonId } : null
    const orders = Array.isArray(raw.orders)
      ? raw.orders
          .filter((o: { id?: unknown; slug?: unknown; at?: unknown }) => o && typeof o.id === 'string' && /^DEMO-[A-Z0-9]{1,10}$/.test(o.id) && isId(o.slug) && typeof o.at === 'number')
          .slice(-50)
      : []
    return { owned, completed, lastLesson, orders }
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
