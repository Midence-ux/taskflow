import { createFileRoute, useNavigate, useRouter } from '@tanstack/react-router'
import TaskForm from '../../components/TaskForm'
import {
  editTask,
  fetchCategories,
  fetchTask,
} from '../../lib/tasks.functions'

export const Route = createFileRoute('/tasks/$taskId')({
  loader: async ({ params }) => ({
    task: await fetchTask({ data: Number(params.taskId) }),
    categories: await fetchCategories(),
  }),
  notFoundComponent: () => <p className="p-6">Tarea no encontrada</p>,
  component: EditTaskPage,
})

function EditTaskPage() {
  const { task, categories } = Route.useLoaderData()
  const navigate = useNavigate()
  const router = useRouter()

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-4 text-2xl font-bold">Editar tarea</h1>
      <TaskForm
        key={task.id}
        categories={categories}
        initialValues={{
          title: task.title,
          description: task.description ?? '',
          priority: task.priority,
          dueDate: task.dueDate,
          categoryId: task.categoryId,
        }}
        submitLabel="Guardar cambios"
        onSubmit={async (values) => {
          await editTask({ data: { id: task.id, values } })
          await router.invalidate()
          await navigate({ to: '/tasks' })
        }}
      />
    </main>
  )
}