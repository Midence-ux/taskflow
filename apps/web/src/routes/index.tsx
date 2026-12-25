import { createFileRoute, Link } from '@tanstack/react-router'
import { formatDate, todayString } from '../lib/dates'
import { getStats } from '../lib/stats'
import { fetchTasks } from '../lib/tasks.functions'

export const Route = createFileRoute('/')({
  loader: () => fetchTasks(),
  component: DashboardPage,
})

function DashboardPage() {
  const tasks = Route.useLoaderData()
  const today = todayString()
  const stats = getStats(tasks, today)

  const upcoming = tasks
    .filter((t) => t.status === 'pending' && t.dueDate !== null)
    .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''))
    .slice(0, 5)

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-6 text-2xl font-bold">Resumen</h1>

      <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Link to="/tasks" className="rounded-xl border p-4 no-underline">
          <p className="text-3xl font-bold">{stats.total}</p>
          <p className="text-sm opacity-70">Total</p>
        </Link>
        <Link
          to="/tasks"
          search={{ status: 'pending' }}
          className="rounded-xl border p-4 no-underline"
        >
          <p className="text-3xl font-bold">{stats.pending}</p>
          <p className="text-sm opacity-70">Pendientes</p>
        </Link>
        <Link
          to="/tasks"
          search={{ status: 'completed' }}
          className="rounded-xl border p-4 no-underline"
        >
          <p className="text-3xl font-bold">{stats.completed}</p>
          <p className="text-sm opacity-70">Completadas</p>
        </Link>
        <Link
          to="/tasks"
          search={{ overdue: true }}
          className="rounded-xl border p-4 no-underline"
        >
          <p className="text-3xl font-bold">{stats.overdue}</p>
          <p className="text-sm opacity-70">Vencidas</p>
        </Link>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Próximas a vencer</h2>
        {upcoming.length === 0 ? (
          <p className="opacity-70">No hay tareas con fecha pendiente.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {upcoming.map((t) => (
              <li key={t.id} className="flex justify-between rounded-xl border p-3">
                <Link to="/tasks/$taskId" params={{ taskId: String(t.id) }}>
                  {t.title}
                </Link>
                <span className={t.dueDate !== null && t.dueDate < today ? 'text-red-500' : ''}>
                  {t.dueDate ? formatDate(t.dueDate) : ''}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}