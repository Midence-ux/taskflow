import { createFileRoute } from '@tanstack/react-router'
import { fetchTask } from '../../lib/tasks.functions'

export const Route = createFileRoute('/tasks/$taskId')({
  loader: ({ params }) => fetchTask({ data: Number(params.taskId) }),
  notFoundComponent: () => <p className="p-6">Tarea no encontrada</p>,
  component: TaskDetailPage,
})

function TaskDetailPage() {
  const task = Route.useLoaderData()
  return (
    <main className="page-wrap p-6">
      <h1 className="text-2xl font-bold">{task.title}</h1>
      <p>Prioridad: {task.priority}</p>
      <p>Descripción: {task.description}</p>
      <p>Fecha de vencimiento: {task.dueDate}</p>
    </main>
  )
}