import { createFileRoute, useRouter } from '@tanstack/react-router'
import TaskCard from '../../components/TaskCard'
import { fetchTasks, removeTask, toggleTask, fetchCategories } from '../../lib/tasks.functions'
import NavLink from '../../components/NavLink'

export const Route = createFileRoute('/tasks/')({
    loader: async () => ({
    tasks: await fetchTasks(),
    categories: await fetchCategories(),
  }),
  component: TasksPage,
})

function TasksPage() {
  const { tasks, categories } = Route.useLoaderData()
  const router = useRouter()

  async function handleToggle(id: number) {
    await toggleTask({ data: id })
    await router.invalidate()
  }

  async function handleDelete(id: number) {
    await removeTask({ data: id })
    await router.invalidate()
  }

  if (tasks.length === 0) {
    return <p className="p-6">No hay tareas todavía.</p>
  }

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-4 text-2xl font-bold">Tareas</h1>
      <NavLink to="/tasks/new" label="Nueva tarea"/>
      <br className="my-4" />
      <ul className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            category={categories.find((c) => c.id === task.categoryId)}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </main>
  )
}