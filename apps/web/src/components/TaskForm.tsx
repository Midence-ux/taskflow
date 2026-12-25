import { useState } from 'react'
import type { NewTask, Priority, Category } from '../lib/types'

interface TaskFormProps {
    categories: Array<Category>
    initialValues?: NewTask
    onSubmit: (data: NewTask) => Promise<void>
    submitLabel: string
}

const emptyTask: NewTask = {
    title: '',
    description: '',
    priority: 'medium',
    dueDate: null,
    categoryId: null,
}

export default function TaskForm({
    categories,
    initialValues = emptyTask,
    onSubmit,
    submitLabel,
}: TaskFormProps) {
    const [values, setValues] = useState<NewTask>(initialValues)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (values.title.trim() === '') {
            setError('El título es obligatorio')
            return
        }
        setError(null)
        await onSubmit(values)
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
                value={values.title}
                onChange={(e) => setValues({ ...values, title: e.target.value })}
                placeholder="Título"
            />
            <textarea
                value={values.description}
                onChange={(e) => setValues({ ...values, description: e.target.value })}
                placeholder="Descripción"
            />
            <label className="flex flex-col gap-1 text-sm">
                Fecha límite
                <input
                    type="date"
                    value={values.dueDate ?? ''}
                    onChange={(e) =>
                        setValues({
                            ...values,
                            dueDate: e.target.value === '' ? null : e.target.value,
                        })
                    }
                />
            </label>
            <select
                value={values.priority}
                onChange={(e) =>
                    setValues({ ...values, priority: e.target.value as Priority })
                }
            >
                <option value="low">Baja</option>
                <option value="medium">Media</option>
                <option value="high">Alta</option>
            </select>
            <label className="flex flex-col gap-1 text-sm">
                Categoría
                <select
                    value={values.categoryId ?? ''}
                    onChange={(e) =>
                        setValues({
                            ...values,
                            categoryId: e.target.value === '' ? null : Number(e.target.value),
                        })
                    }
                >
                    <option value="">Sin categoría</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
            </label>
            {error && <p className="text-red-500">{error}</p>}
            <button type="submit">{submitLabel}</button>
        </form>
    )
}