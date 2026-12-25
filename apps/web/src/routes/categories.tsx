import { useState } from 'react'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { addCategory, removeCategory } from '../lib/categories.functions'
import { fetchCategories } from '../lib/tasks.functions'

export const Route = createFileRoute('/categories')({
  loader: () => fetchCategories(),
  component: CategoriesPage,
})

function CategoriesPage() {
  const categories = Route.useLoaderData()
  const router = useRouter()
  const [name, setName] = useState('')
  const [color, setColor] = useState('#3b82f6')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      await addCategory({ data: { name, color } })
      setName('')
      setError(null)
      await router.invalidate()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    }
  }

  async function handleDelete(id: number) {
    const result = await removeCategory({ data: id })
    if (result === 'in-use') {
      setError('No puedes eliminar una categoría que tiene tareas')
      return
    }
    setError(null)
    await router.invalidate()
  }

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-4 text-2xl font-bold">Categorías</h1>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre"
        />
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      {error && <p className="mb-3 text-red-500">{error}</p>}

      <ul className="flex flex-col gap-2">
        {categories.map((c) => (
          <li key={c.id} className="flex items-center gap-3 rounded-xl border p-3">
            <span
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: c.color }}
            />
            <span className="flex-1">{c.name}</span>
            <button type="button" onClick={() => handleDelete(c.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}