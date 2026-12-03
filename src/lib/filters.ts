import type { Priority, Status, Task, TaskFilters } from './types'

export const statuses: Array<Status> = ['pending', 'completed']
export const priorities: Array<Priority> = ['low', 'medium', 'high']

export function filterTasks(
  tasks: Array<Task>,
  filters: TaskFilters,
  today: string,
): Array<Task> {
  const text = filters.search?.toLowerCase()

  return tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false
    if (filters.priority && task.priority !== filters.priority) return false
    if (filters.categoryId && task.categoryId !== filters.categoryId) {
      return false
    }
    if (filters.overdue) {
      if (task.status !== 'pending') return false
      if (task.dueDate === null || task.dueDate >= today) return false
    }
    if (text) {
      const content = `${task.title} ${task.description ?? ''}`.toLowerCase()
      if (!content.includes(text)) return false
    }
    return true
  })
}