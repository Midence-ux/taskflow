import type { Task } from './types'

export interface TaskStats {
  total: number
  pending: number
  completed: number
  overdue: number
  dueToday: number
}

export function getStats(tasks: Array<Task>, today: string): TaskStats {
  const pending = tasks.filter((t) => t.status === 'pending')

  return {
    total: tasks.length,
    pending: pending.length,
    completed: tasks.length - pending.length,
    overdue: pending.filter((t) => t.dueDate !== null && t.dueDate < today).length,
    dueToday: pending.filter((t) => t.dueDate === today).length,
  }
}