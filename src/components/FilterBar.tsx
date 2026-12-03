import { priorities, statuses } from '../lib/filters'
import type { Category, TaskFilters } from '../lib/types'

interface FilterBarProps {
  filters: TaskFilters
  categories: Array<Category>
  onChange: (filters: TaskFilters) => void
}

export default function FilterBar({
  filters,
  categories,
  onChange,
}: FilterBarProps) {
  return (
    <div className="mb-4 flex flex-wrap gap-3">
      <input
        type="search"
        placeholder="Buscar..."
        value={filters.search ?? ''}
        onChange={(e) =>
          onChange({ ...filters, search: e.target.value || undefined })
        }
      />

      <select
        value={filters.status ?? ''}
        onChange={(e) =>
          onChange({
            ...filters,
            status: statuses.find((s) => s === e.target.value),
          })
        }
      >
        <option value="">Todos los estados</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={filters.priority ?? ''}
        onChange={(e) =>
          onChange({
            ...filters,
            priority: priorities.find((p) => p === e.target.value),
          })
        }
      >
        <option value="">Todas las prioridades</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select
        value={filters.categoryId ?? ''}
        onChange={(e) =>
          onChange({
            ...filters,
            categoryId: e.target.value ? Number(e.target.value) : undefined,
          })
        }
      >
        <option value="">Todas las categorías</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={filters.overdue ?? false}
          onChange={(e) =>
            onChange({ ...filters, overdue: e.target.checked ? true : undefined })
          }
        />
        Solo vencidas
      </label>

      <button type="button" onClick={() => onChange({})}>
        Limpiar filtros
      </button>
    </div>
  )
}