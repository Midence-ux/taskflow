import type { Priority, Task, Category } from '#/lib/types'
import { formatDate } from '../lib/dates'
import { Link } from '@tanstack/react-router'

interface TaskCardProps {
    task: Task
    category?: Category
    onToggle: (id: number) => void
    onDelete: (id: number) => void
}

const priorityStyles: Record<Priority, string> = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
}

export default function TaskCard({ task, category, onToggle, onDelete }: TaskCardProps) {
    const done = task.status === 'completed'

    return (
        <li className="flex items-center gap-3 rounded-xl border p-4">
            <input
                type="checkbox"
                checked={done}
                onChange={() => onToggle(task.id)}
            />
            <div className="flex-1">
                <Link to="/tasks/$taskId" params={{ taskId: String(task.id) }}>
                    <p className={done ? 'line-through opacity-60' : ''}>{task.title}</p>
                </Link>
                {task.description && (
                    <p className="text-sm opacity-70">{task.description}</p>
                )}
                {task.dueDate && (
                    <p className="text-xs opacity-60">{formatDate(task.dueDate)}</p>
                )}
            </div>
            {category && (
                <span
                    style={{ backgroundColor: category.color }}
                    className="rounded-full px-2 py-1 text-xs"
                >
                    {category.name}
                </span>
            )}
            <span className={`rounded-full px-2 py-1 text-xs ${priorityStyles[task.priority]}`}>
                {task.priority}
            </span>
            <button onClick={() => onDelete(task.id)}>Eliminar</button>
            <Link
                to="/tasks/$taskId"
                params={{ taskId: String(task.id) }}
            >
                Editar
            </Link>
        </li>
    )
}