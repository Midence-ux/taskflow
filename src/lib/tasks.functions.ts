import { createServerFn } from '@tanstack/react-start'
import { notFound } from '@tanstack/react-router'
import { getTask, getTasks, createTask, deleteTask, updateTask, getCategories } from './store'
import type { NewTask, Priority } from './types'

const priorities: Array<Priority> = ['low', 'medium', 'high']

function parseNewTask(input: unknown): NewTask {
  if (typeof input !== 'object' || input === null) {
    throw new Error('Datos inválidos')
  }
  const data = input as Record<string, unknown>

  if (typeof data.title !== 'string' || data.title.trim() === '') {
    throw new Error('El título es obligatorio')
  }
  if (!priorities.includes(data.priority as Priority)) {
    throw new Error('Prioridad inválida')
  }

  return {
    title: data.title.trim(),
    description: typeof data.description === 'string' ? data.description : undefined,
    priority: data.priority as Priority,
    dueDate: typeof data.dueDate === 'string' && data.dueDate !== '' ? data.dueDate : null,
    categoryId: typeof data.categoryId === 'number' ? data.categoryId : null,
  }
}

export const addTask = createServerFn({ method: 'POST' })
  .validator(parseNewTask)
  .handler(({ data }) => createTask(data))

export const fetchTasks = createServerFn({ method: 'GET' }).handler(() => {
  return getTasks()
})

export const fetchTask = createServerFn({ method: 'GET' })
  .validator((id: number) => id)
  .handler(({ data: id }) => {
    const task = getTask(id)
    if (!task) throw notFound()
    return task
  })

export const toggleTask = createServerFn({ method: 'POST' })
  .validator((id: number) => id)
  .handler(({ data: id }) => {
    const task = getTask(id)
    if (!task) throw notFound()
    const status = task.status === 'completed' ? 'pending' : 'completed'
    return updateTask(id, { status })
  })

export const editTask = createServerFn({method: 'POST'})
  .validator((input: unknown)=>{
    if (typeof input !== 'object' || input === null){
      throw new Error('Datos invalidos')
    }
    const {id, values} = input as { id?: unknown; values?: unknown}
    if (typeof id !== 'number'){
      throw new Error('Id invalido')
    }
    return {id, values: parseNewTask(values)}
  })
  .handler(({data})=>{
    const task = updateTask(data.id, data.values)
    if (!task) throw notFound()
    return task
  })

export const removeTask = createServerFn({ method: 'POST' })
  .validator((id: number) => id)
  .handler(({ data: id }) => {
    return deleteTask(id)
  })

export const fetchCategories = createServerFn({method: 'GET'}).handler(() => {
  return getCategories()
})