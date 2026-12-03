export type Priority = 'low' | 'medium' | 'high'
export type Status = 'pending' | 'completed'

export interface Category {
  id: number
  name: string
  color: string
}

export interface Task {
  id: number
  title: string
  description?: string
  priority: Priority
  status: Status
  dueDate: string | null
  categoryId: number | null
  createdAt: string
}

export type NewTask = Omit<Task, 'id' | 'createdAt' | 'status'>
export type UpdateTask = Partial<NewTask> & { status?: Status }

export interface TaskFilters {
  status?: Status
  priority?: Priority
  categoryId?: number
  search?: string
  overdue?: boolean
}