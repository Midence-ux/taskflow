import { createFileRoute } from '@tanstack/react-router'
import TaskCard from '../../components/TaskCard'
import { fetchTasks } from '../../lib/tasks.functions'

export const Route = createFileRoute('/tasks/')({
  loader: () => fetchTasks(),
  component: TasksPage,
})

function TasksPage() {
  const tasks = Route.useLoaderData()

  if (tasks.length === 0) {
    return <p className="p-6">No hay tareas todavía.</p>
  }

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-4 text-2xl font-bold">Tareas</h1>
      <ul className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={(id) => console.log('toggle', id)}
            onDelete={(id) => console.log('delete', id)}
          />
        ))}
      </ul>
    </main>
  )
}