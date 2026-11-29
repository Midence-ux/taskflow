import { createFileRoute, useNavigate } from '@tanstack/react-router'
import TaskForm from '../../components/TaskForm'
import { addTask } from '../../lib/tasks.functions'

export const Route = createFileRoute('/tasks/new')({
  component: NewTaskPage,
})

function NewTaskPage() {
  const navigate = useNavigate()

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-4 text-2xl font-bold">Nueva tarea</h1>
      <TaskForm
        submitLabel="Crear"
        onSubmit={async (data) => {
          await addTask({ data })
          await navigate({ to: '/tasks' })
        }}
      />
    </main>
  )
}