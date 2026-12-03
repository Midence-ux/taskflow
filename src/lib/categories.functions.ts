import { createServerFn } from '@tanstack/react-start'
import { createCategory, deleteCategory, getCategories } from './store'

function parseNewCategory(input: unknown): { name: string; color: string } {
  if (typeof input !== 'object' || input === null) {
    throw new Error('Datos inválidos')
  }
  const data = input as Record<string, unknown>

  if (typeof data.name !== 'string' || data.name.trim() === '') {
    throw new Error('El nombre es obligatorio')
  }
  if (typeof data.color !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(data.color)) {
    throw new Error('Color inválido')
  }

  return { name: data.name.trim(), color: data.color }
}

export const addCategory = createServerFn({ method: 'POST' })
  .validator(parseNewCategory)
  .handler(({ data }) => {
    const exists = getCategories().some(
      (c) => c.name.toLowerCase() === data.name.toLowerCase(),
    )
    if (exists) throw new Error('Ya existe una categoría con ese nombre')
    return createCategory(data.name, data.color)
  })

export const removeCategory = createServerFn({ method: 'POST' })
  .validator((id: number) => id)
  .handler(({ data: id }) => deleteCategory(id))