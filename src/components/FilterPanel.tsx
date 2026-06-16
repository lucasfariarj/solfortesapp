'use client'
import { X, RotateCcw } from 'lucide-react'
import { Filters, StageConfig } from '@/types'
import { initialDeals } from '@/lib/data'
import { ownerColors } from '@/lib/utils'
import clsx from 'clsx'

const allOwners = Array.from(new Set(initialDeals.map(d => d.owner))).map(owner => {
  const deal = initialDeals.find(d => d.owner === owner)!
  return { name: owner, initials: deal.ownerInitials, color: deal.ownerColor }
})

const allTags = Array.from(new Set(initialDeals.flatMap(d => d.tags))).filter(Boolean)

interface FilterPanelProps {
  open: boolean
  filters: Filters
  onFiltersChange: (f: Filters) => void
  onClose: () => void
  stages: StageConfig[]
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">{children}</p>
}

function CheckRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2 py-1 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-3.5 h-3.5 accent-green-700 cursor-pointer"
      />
      <span className={clsx('text-xs transition-colors', checked ? 'text-gray-900 font-medium' : 'text-gray-600 group-hover:text-gray-900')}>
        {label}
      </span>
    </label>
  )
}

export default function FilterPanel({ open, filters, onFiltersChange, onClose, stages }: FilterPanelProps) {
  const stageIds = stages.map(s => s.id)

  const activeCount = [
    filters.stages.length < stages.length,
    filters.owners.length < allOwners.length,
    allTags.length > 0 && filters.tags.length < allTags.length,
    filters.overdueOnly,
    filters.minValue > 0,
    filters.maxValue < 100000,
  ].filter(Boolean).length

  function toggle<T>(arr: T[], val: T): T[] {
    return arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]
  }

  function toggleAll<T>(arr: T[], all: T[]): T[] {
    return arr.length === all.length ? [] : [...all]
  }

  function reset() {
    onFiltersChange({
      stages: stageIds,
      owners: allOwners.map(o => o.name),
      tags: [...allTags],
      overdueOnly: false,
      minValue: 0,
      maxValue: 100000,
      search: filters.search,
    })
  }

  return (
    <>
      {open && <div className="fixed inset-0 z-20 bg-black/10" onClick={onClose} />}

      <div
        className="fixed top-0 right-0 h-full z-30 bg-white border-l border-gray-200 flex flex-col transition-transform duration-200"
        style={{ width: 280, transform: open ? 'translateX(0)' : 'translateX(100%)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-900">Filtros</span>
            {activeCount > 0 && (
              <span className="text-xs px-1.5 py-0.5 rounded-full font-medium bg-green-100 text-green-800">
                {activeCount} ativo{activeCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={reset} className="h-7 px-2 rounded-md text-xs text-gray-500 flex items-center gap-1 hover:bg-gray-100 transition-colors">
              <RotateCcw size={12} /> Limpar
            </button>
            <button onClick={onClose} className="w-7 h-7 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-5">

          {/* Busca */}
          <div>
            <SectionTitle>Buscar</SectionTitle>
            <input
              type="text"
              placeholder="Título, empresa..."
              value={filters.search}
              onChange={e => onFiltersChange({ ...filters, search: e.target.value })}
              className="w-full h-8 border border-gray-200 rounded-lg px-3 text-xs text-gray-800 outline-none focus:border-gray-400 bg-gray-50 focus:bg-white transition-colors"
            />
          </div>

          {/* Etapas — dinâmico */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <SectionTitle>Etapa</SectionTitle>
              <button
                onClick={() => onFiltersChange({ ...filters, stages: toggleAll(filters.stages, stageIds) })}
                className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
              >
                {filters.stages.length === stages.length ? 'Limpar' : 'Todas'}
              </button>
            </div>
            {stages.map(stage => (
              <div key={stage.id} className="flex items-center gap-2 py-1">
                <input
                  type="checkbox"
                  checked={filters.stages.includes(stage.id)}
                  onChange={() => onFiltersChange({ ...filters, stages: toggle(filters.stages, stage.id) })}
                  className="w-3.5 h-3.5 accent-green-700 cursor-pointer"
                />
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: stage.color }} />
                <span className={clsx('text-xs transition-colors',
                  filters.stages.includes(stage.id) ? 'text-gray-900 font-medium' : 'text-gray-600'
                )}>
                  {stage.label}
                </span>
              </div>
            ))}
          </div>

          {/* Responsável */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <SectionTitle>Responsável</SectionTitle>
              <button
                onClick={() => onFiltersChange({ ...filters, owners: toggleAll(filters.owners, allOwners.map(o => o.name)) })}
                className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
              >
                {filters.owners.length === allOwners.length ? 'Limpar' : 'Todos'}
              </button>
            </div>
            {allOwners.map(owner => {
              const c = ownerColors[owner.color] ?? ownerColors.blue
              return (
                <label key={owner.name} className="flex items-center gap-2 py-1 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.owners.includes(owner.name)}
                    onChange={() => onFiltersChange({ ...filters, owners: toggle(filters.owners, owner.name) })}
                    className="w-3.5 h-3.5 accent-green-700 cursor-pointer"
                  />
                  <div className={clsx('w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0', c.bg, c.text)}>
                    {owner.initials}
                  </div>
                  <span className={clsx('text-xs transition-colors truncate', filters.owners.includes(owner.name) ? 'text-gray-900 font-medium' : 'text-gray-600 group-hover:text-gray-900')}>
                    {owner.name}
                  </span>
                </label>
              )
            })}
          </div>

          {/* Tags */}
          {allTags.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <SectionTitle>Tags</SectionTitle>
                <button
                  onClick={() => onFiltersChange({ ...filters, tags: toggleAll(filters.tags, allTags) })}
                  className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
                >
                  {filters.tags.length === allTags.length ? 'Limpar' : 'Todas'}
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => onFiltersChange({ ...filters, tags: toggle(filters.tags, tag) })}
                    className={clsx(
                      'text-xs px-2 py-1 rounded-full border transition-colors',
                      filters.tags.includes(tag)
                        ? 'bg-green-700 border-green-700 text-white'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400'
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Valor */}
          <div>
            <SectionTitle>Valor (R$)</SectionTitle>
            <div className="flex gap-2 items-center">
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-1">Mínimo</p>
                <input
                  type="number" min={0} max={filters.maxValue} value={filters.minValue}
                  onChange={e => onFiltersChange({ ...filters, minValue: Number(e.target.value) })}
                  className="w-full h-8 border border-gray-200 rounded-lg px-2 text-xs text-gray-800 outline-none focus:border-gray-400 bg-gray-50 focus:bg-white transition-colors"
                />
              </div>
              <span className="text-gray-300 text-sm mt-4">—</span>
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-1">Máximo</p>
                <input
                  type="number" min={filters.minValue} value={filters.maxValue}
                  onChange={e => onFiltersChange({ ...filters, maxValue: Number(e.target.value) })}
                  className="w-full h-8 border border-gray-200 rounded-lg px-2 text-xs text-gray-800 outline-none focus:border-gray-400 bg-gray-50 focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Status */}
          <div>
            <SectionTitle>Status</SectionTitle>
            <label className="flex items-center gap-2 py-1 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.overdueOnly}
                onChange={() => onFiltersChange({ ...filters, overdueOnly: !filters.overdueOnly })}
                className="w-3.5 h-3.5 accent-red-600 cursor-pointer"
              />
              <span className={clsx('text-xs transition-colors', filters.overdueOnly ? 'text-red-700 font-medium' : 'text-gray-600 group-hover:text-gray-900')}>
                Somente atrasados
              </span>
              <span className="ml-auto text-xs text-red-400">
                {initialDeals.filter(d => d.overdue).length}
              </span>
            </label>
          </div>

        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={onClose}
            className="w-full h-8 rounded-lg text-xs font-medium text-white transition-colors hover:opacity-90"
            style={{ background: '#1A6B3C' }}
          >
            Aplicar filtros
          </button>
        </div>
      </div>
    </>
  )
}
