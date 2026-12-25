import type { Category, NewTask, Task, UpdateTask } from './types'

let categories: Array<Category> = [
    { id: 1, name: 'Trabajo', color: '#3b82f6' },
    { id: 2, name: 'Personal', color: '#10b981' },
]

let tasks: Array<Task> = [
    {
        id: 1,
        title: 'Aprender TypeScript',
        description: 'Aprender los conceptos básicos de TypeScript y cómo usarlo en proyectos de React.',
        priority: 'medium',
        status: 'pending',
        dueDate: '01/12/26',
        categoryId: 2,
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        title: 'Aprender TanStack Start',
        description: 'Aprender los conceptos básicos de TanStack Start y cómo usarlo en proyectos de React.',
        priority: 'low',
        status: 'completed',
        dueDate: '29/09/26',
        categoryId: 2,
        createdAt: new Date().toISOString(),
    },
]

let nextTaskId = 3
let nextCategoryId = 3

export function getTasks(): Array<Task> {
    return tasks
}

export function getTask(id: number): Task | undefined {
    return tasks.find((t) => t.id === id)
}

export function createTask(data: NewTask): Task {
    const task: Task = {
        ...data,
        id: nextTaskId++,
        status: 'pending',
        createdAt: new Date().toISOString(),
    }
    tasks = [...tasks, task]
    return task
}

export function updateTask(id: number, data: UpdateTask): Task | undefined {
    const task = getTask(id)
    if (!task) return undefined

    const updatedTask: Task = { ...task, ...data }
    tasks = tasks.map((t) => (t.id === id ? updatedTask : t))
    return updatedTask
}

export function deleteTask(id: number): boolean {
    const exists = tasks.some((t) => t.id === id)
    if (!exists) return false

    tasks = tasks.filter((t) => t.id !== id)
    return true
}

export function getCategories(): Array<Category> {
  return categories
}

export function createCategory(name: string, color: string): Category {
  const category: Category = { id: nextCategoryId++, name, color }
  categories = [...categories, category]
  return category
}

export type DeleteCategoryResult = 'deleted' | 'not-found' | 'in-use'

export function deleteCategory(id: number): DeleteCategoryResult {
  if (!categories.some((c) => c.id === id)) return 'not-found'
  if (tasks.some((t) => t.categoryId === id)) return 'in-use'

  categories = categories.filter((c) => c.id !== id)
  return 'deleted'
}