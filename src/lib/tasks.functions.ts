import { createServerFn } from '@tanstack/react-start'
import { notFound } from '@tanstack/react-router'
import { getTask, getTasks } from './store'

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