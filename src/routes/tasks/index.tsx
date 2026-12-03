import { createFileRoute, useRouter } from '@tanstack/react-router'
import TaskCard from '../../components/TaskCard'
import { fetchTasks, removeTask, toggleTask, fetchCategories } from '../../lib/tasks.functions'
import NavLink from '../../components/NavLink'
import { priorities, statuses, filterTasks } from '../../lib/filters'
import FilterBar from '../../components/FilterBar'
import type { TaskFilters } from '../../lib/types'
import { todayString } from '#/lib/dates'

function validateSearch(search: Record<string, unknown>): TaskFilters {
  const text = search.search

  return {
    status: statuses.find((s) => s === search.status),
    priority: priorities.find((p) => p === search.priority),
    categoryId:
      typeof search.categoryId === 'number' ? search.categoryId : undefined,
    search: text === undefined || text === '' ? undefined : String(text),
    overdue: search.overdue === true ? true : undefined
  }
}

export const Route = createFileRoute('/tasks/')({
    validateSearch,
    loader: async () => ({
    tasks: await fetchTasks(),
    categories: await fetchCategories(),
  }),
  component: TasksPage,
})

function TasksPage() {
  const { tasks, categories } = Route.useLoaderData()
  const filters = Route.useSearch()
  const navigate = Route.useNavigate()
  const router = useRouter()

  const visibleTasks = filterTasks(tasks, filters, todayString())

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
      <NavLink to="/tasks/new" label ="Nueva tarea"/>

      {/* ← Paso 5: la barra de filtros */}
      <FilterBar
        filters={filters}
        categories={categories}
        onChange={(next) => navigate({ search: next, replace: true })}
      />

      {/* ← Paso 3: los tres estados posibles */}
      {tasks.length === 0 ? (
        <p>No hay tareas todavía.</p>
      ) : visibleTasks.length === 0 ? (
        <p>Ninguna tarea coincide con los filtros.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              category={categories.find((c) => c.id === task.categoryId)}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </main>
  )
}