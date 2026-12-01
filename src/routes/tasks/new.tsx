import { createFileRoute, useNavigate } from '@tanstack/react-router'
import TaskForm from '../../components/TaskForm'
import { fetchCategories, addTask } from '../../lib/tasks.functions'

export const Route = createFileRoute('/tasks/new')({
  loader: () => fetchCategories(),
  component: NewTaskPage,
})

function NewTaskPage() {
  const navigate = useNavigate()
  const categories = Route.useLoaderData()

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-4 text-2xl font-bold">Nueva tarea</h1>
      <TaskForm
        categories={categories}
        submitLabel="Crear"
        onSubmit={async (data) => {
          await addTask({ data })
          await navigate({ to: '/tasks' })
        }}
      />
    </main>
  )
}