'use client'
import { Search, Filter, Plus, X } from 'lucide-react'
import { ViewType, Filters } from '@/types'
import clsx from 'clsx'

const titles: Record<ViewType, string> = {
  pipeline: 'Pipeline de Vendas',
  contacts: 'Contatos',
  activities: 'Atividades',
}

const addLabels: Record<ViewType, string> = {
  pipeline: 'Negócio',
  contacts: 'Contato',
  activities: 'Atividade',
}

interface TopbarProps {
  view: ViewType
  filters: Filters
  onFiltersChange: (f: Filters) => void
  filterCount: number
  onFilterOpen: () => void
  onAdd: () => void
}

export default function Topbar({ view, filters, onFiltersChange, filterCount, onFilterOpen, onAdd }: TopbarProps) {
  return (
    <div className="h-12 bg-white border-b border-gray-200 flex items-center px-4 gap-3 flex-shrink-0">
      <span className="text-sm font-medium text-gray-900">{titles[view]}</span>
      <span className="text-gray-300">›</span>
      <span className="text-sm text-gray-400">Meu Pipeline</span>

      <div className="relative ml-3" style={{ maxWidth: 240, flex: 1 }}>
        <Search size={13} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar negócios..."
          value={filters.search}
          onChange={e => onFiltersChange({ ...filters, search: e.target.value })}
          className="w-full h-7 border border-gray-200 rounded-md bg-gray-50 pl-7 pr-3 text-xs text-gray-800 outline-none focus:border-gray-400 focus:bg-white transition-colors"
        />
      </div>

      <div className="ml-auto flex gap-2 items-center">
        <button
          onClick={onFilterOpen}
          className={clsx(
            'h-7 px-3 rounded-md text-xs font-medium border flex items-center gap-1.5 transition-colors relative',
            filterCount > 0
              ? 'border-green-600 bg-green-50 text-green-800 hover:bg-green-100'
              : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
          )}
        >
          <Filter size={12} />
          Filtrar
          {filterCount > 0 && (
            <span className="ml-0.5 bg-green-700 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold leading-none" style={{ fontSize: 10 }}>
              {filterCount}
            </span>
          )}
        </button>

        <button
          onClick={onAdd}
          className="h-7 px-3 rounded-md text-xs font-medium flex items-center gap-1.5 text-white transition-colors hover:opacity-90"
          style={{ background: '#1A6B3C' }}
        >
          <Plus size={13} /> {addLabels[view]}
        </button>
      </div>
    </div>
  )
}
