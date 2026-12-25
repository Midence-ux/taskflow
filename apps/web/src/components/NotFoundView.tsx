import { Link } from '@tanstack/react-router'

export default function NotFoundView() {
  return (
    <main className="page-wrap p-6">
      <h1 className="mb-2 text-xl font-bold">Página no encontrada</h1>
      <Link to="/tasks">Volver a las tareas</Link>
    </main>
  )
}