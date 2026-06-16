'use client'
import { useState, useRef, useEffect } from 'react'
import {
  DndContext, DragOverlay, PointerSensor, useSensor, useSensors,
  closestCorners, type DragStartEvent, type DragOverEvent, type DragEndEvent,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  Plus, Pencil, Trash2, Check, X,
  MoreHorizontal, ArrowRight, Eye, Copy, AlertCircle, Clock, Building2, GripVertical,
} from 'lucide-react'
import { Deal, StageConfig } from '@/types'
import { formatCurrency, ownerColors } from '@/lib/utils'
import { STAGE_COLORS } from '@/lib/data'
import clsx from 'clsx'

interface PipelineViewProps {
  deals: Deal[]
  stages: StageConfig[]
  onDealClick: (deal: Deal) => void
  onStagesChange: (stages: StageConfig[]) => void
}

// ── Color dot ─────────────────────────────────────────────────────────────
function ColorDot({ color, selected, onClick }: { color: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-5 h-5 rounded-full border-2 transition-all flex-shrink-0"
      style={{
        background: color,
        borderColor: selected ? '#111827' : 'transparent',
        transform: selected ? 'scale(1.2)' : 'scale(1)',
      }}
    />
  )
}

// ── Static card (used in DragOverlay) ────────────────────────────────────
function StaticCard({ deal }: { deal: Deal }) {
  const colors = ownerColors[deal.ownerColor] ?? ownerColors.blue
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-2.5 shadow-xl rotate-1 cursor-grabbing w-52">
      <p className="text-xs font-medium text-gray-900 mb-1 leading-snug pr-5">{deal.title}</p>
      <p className="text-xs text-gray-500 mb-1.5 flex items-center gap-1">
        <Building2 size={11} /> {deal.company}
      </p>
      {deal.tags.length > 0 && (
        <div className="flex gap-1 flex-wrap mb-1.5">
          {deal.tags.map(tag => (
            <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-teal-50 text-teal-800">{tag}</span>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-gray-900">{formatCurrency(deal.value)}</span>
        <div className={clsx('w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold', colors.bg, colors.text)}>
          {deal.ownerInitials}
        </div>
      </div>
      <p className={clsx('text-xs mt-1 flex items-center gap-1', deal.overdue ? 'text-red-500' : 'text-gray-400')}>
        {deal.overdue ? <AlertCircle size={11} /> : <Clock size={11} />}
        {deal.dueDate}
      </p>
    </div>
  )
}

// ── Sortable deal card ────────────────────────────────────────────────────
function SortableDealCard({
  deal, stages, isDragging, onClick, onMoveToStage, onDelete,
}: {
  deal: Deal; stages: StageConfig[]; isDragging: boolean
  onClick: () => void
  onMoveToStage: (id: string) => void
  onDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: deal.id })
  const [menuOpen, setMenuOpen] = useState(false)
  const [submenuOpen, setSubmenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const colors = ownerColors[deal.ownerColor] ?? ownerColors.blue

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  }

  useEffect(() => {
    if (!menuOpen) return
    const handle = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false); setSubmenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [menuOpen])

  const otherStages = stages.filter(s => s.id !== deal.stage)

  return (
    <div ref={setNodeRef} style={style} className="relative group">
      <div
        onClick={onClick}
        className="bg-white border border-gray-200 rounded-lg p-2.5 cursor-pointer hover:border-gray-300 hover:shadow-sm transition-all select-none"
      >
        {/* Drag handle */}
        <div
          {...attributes}
          {...listeners}
          onClick={e => e.stopPropagation()}
          className="absolute left-1.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 p-0.5"
        >
          <GripVertical size={13} />
        </div>

        {/* Three-dot */}
        <button
          onClick={e => { e.stopPropagation(); setMenuOpen(v => !v); setSubmenuOpen(false) }}
          className={clsx(
            'absolute top-2 right-2 w-5 h-5 rounded flex items-center justify-center transition-all',
            menuOpen
              ? 'opacity-100 bg-gray-100 text-gray-700'
              : 'opacity-0 group-hover:opacity-100 text-gray-400 hover:bg-gray-100 hover:text-gray-700'
          )}
        >
          <MoreHorizontal size={13} />
        </button>

        <p className="text-xs font-medium text-gray-900 mb-1 leading-snug px-4">{deal.title}</p>
        <p className="text-xs text-gray-500 mb-1.5 flex items-center gap-1">
          <Building2 size={11} /> {deal.company}
        </p>

        {deal.tags.length > 0 && (
          <div className="flex gap-1 flex-wrap mb-1.5">
            {deal.tags.map(tag => (
              <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-teal-50 text-teal-800">{tag}</span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-900">{formatCurrency(deal.value)}</span>
          <div className={clsx('w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold', colors.bg, colors.text)}>
            {deal.ownerInitials}
          </div>
        </div>

        <p className={clsx('text-xs mt-1 flex items-center gap-1', deal.overdue ? 'text-red-500' : 'text-gray-400')}>
          {deal.overdue ? <AlertCircle size={11} /> : <Clock size={11} />}
          {deal.dueDate}
        </p>
      </div>

      {/* Dropdown */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="absolute right-0 top-7 z-50 bg-white border border-gray-200 rounded-xl shadow-lg py-1 min-w-44"
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={() => { onClick(); setMenuOpen(false) }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Eye size={13} className="text-gray-400" /> Ver detalhes
          </button>

          <div
            className="relative"
            onMouseEnter={() => setSubmenuOpen(true)}
            onMouseLeave={() => setSubmenuOpen(false)}
          >
            <button className="w-full flex items-center justify-between gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors">
              <span className="flex items-center gap-2.5">
                <ArrowRight size={13} className="text-gray-400" /> Mover para
              </span>
              <span className="text-gray-300">›</span>
            </button>
            {submenuOpen && otherStages.length > 0 && (
              <div className="absolute left-full top-0 ml-1 bg-white border border-gray-200 rounded-xl shadow-lg py-1 min-w-40 z-50">
                {otherStages.map(s => (
                  <button
                    key={s.id}
                    onClick={() => { onMoveToStage(s.id); setMenuOpen(false); setSubmenuOpen(false) }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => { navigator.clipboard?.writeText(deal.title); setMenuOpen(false) }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Copy size={13} className="text-gray-400" /> Copiar título
          </button>

          <div className="h-px bg-gray-100 my-1" />

          <button
            onClick={() => { onDelete(); setMenuOpen(false) }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={13} /> Excluir negócio
          </button>
        </div>
      )}
    </div>
  )
}

// ── Droppable column ──────────────────────────────────────────────────────
function DroppableColumn({
  stage, deals, stages, activeId, onDealClick, onMoveToStage, onDeleteDeal, onRename, onDelete, canDelete,
}: {
  stage: StageConfig; deals: Deal[]; stages: StageConfig[]; activeId: string | null
  onDealClick: (d: Deal) => void
  onMoveToStage: (dealId: string, stageId: string) => void
  onDeleteDeal: (dealId: string) => void
  onRename: (label: string, color: string) => void
  onDelete: () => void
  canDelete: boolean
}) {
  const totalValue = deals.reduce((s, d) => s + d.value, 0)
  const dealIds = deals.map(d => d.id)
  const isOver = activeId !== null && !dealIds.includes(activeId)

  return (
    <div
      className={clsx(
        'flex flex-col gap-2 flex-shrink-0 rounded-xl transition-colors',
        isOver ? 'bg-gray-100/70' : ''
      )}
      style={{ width: 210 }}
    >
      <StageHeader
        stage={stage} dealCount={deals.length} totalValue={totalValue}
        onRename={onRename} onDelete={onDelete} canDelete={canDelete}
      />

      <SortableContext items={dealIds} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-2 min-h-12">
          {deals.map(deal => (
            <SortableDealCard
              key={deal.id}
              deal={deal}
              stages={stages}
              isDragging={activeId === deal.id}
              onClick={() => onDealClick(deal)}
              onMoveToStage={stageId => onMoveToStage(deal.id, stageId)}
              onDelete={() => onDeleteDeal(deal.id)}
            />
          ))}
          {/* Drop zone hint when dragging over empty column */}
          {isOver && deals.length === 0 && (
            <div className="border-2 border-dashed border-gray-300 rounded-lg h-16 flex items-center justify-center">
              <span className="text-xs text-gray-400">Soltar aqui</span>
            </div>
          )}
        </div>
      </SortableContext>

      <button className="flex-shrink-0 border border-dashed border-gray-200 rounded-lg py-1.5 px-3 text-xs text-gray-400 flex items-center justify-center gap-1 hover:bg-gray-50 hover:text-gray-500 hover:border-gray-300 transition-colors">
        <Plus size={11} /> Adicionar negócio
      </button>
    </div>
  )
}

// ── Stage header ──────────────────────────────────────────────────────────
function StageHeader({ stage, dealCount, totalValue, onRename, onDelete, canDelete }: {
  stage: StageConfig; dealCount: number; totalValue: number
  onRename: (label: string, color: string) => void
  onDelete: () => void; canDelete: boolean
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(stage.label)
  const [draftColor, setDraftColor] = useState(stage.color)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { if (editing) setTimeout(() => inputRef.current?.focus(), 50) }, [editing])

  function save() {
    if (draft.trim()) onRename(draft.trim(), draftColor)
    setEditing(false)
  }

  if (editing) {
    return (
      <div className="pb-2">
        <input
          ref={inputRef} value={draft} onChange={e => setDraft(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setEditing(false) }}
          className="w-full h-7 border border-green-400 rounded-lg px-2 text-xs font-medium text-gray-900 outline-none mb-2"
        />
        <div className="flex flex-wrap gap-1 mb-2">
          {STAGE_COLORS.map(c => <ColorDot key={c} color={c} selected={draftColor === c} onClick={() => setDraftColor(c)} />)}
        </div>
        <div className="flex gap-1">
          <button onClick={save} className="flex-1 h-6 text-xs font-medium text-white rounded-md flex items-center justify-center gap-1" style={{ background: '#1A6B3C' }}>
            <Check size={11} /> Salvar
          </button>
          <button onClick={() => setEditing(false)} className="w-6 h-6 border border-gray-200 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-100">
            <X size={11} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-1.5 relative group">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide truncate">{stage.label}</p>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-0.5">
          <button onClick={() => { setDraft(stage.label); setDraftColor(stage.color); setEditing(true) }}
            className="w-5 h-5 rounded flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
            <Pencil size={11} />
          </button>
          {canDelete && (
            <button onClick={onDelete} className="w-5 h-5 rounded flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
              <Trash2 size={11} />
            </button>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between mt-0.5">
        <span className="text-xs text-gray-400">{dealCount} negócio{dealCount !== 1 ? 's' : ''}</span>
        <span className="text-xs font-medium text-gray-700">{formatCurrency(totalValue)}</span>
      </div>
      <div className="h-0.5 rounded mt-1.5" style={{ background: stage.color }} />
    </div>
  )
}

// ── Add column popover ────────────────────────────────────────────────────
function AddColumnButton({ onAdd }: { onAdd: (label: string, color: string) => void }) {
  const [open, setOpen] = useState(false)
  const [label, setLabel] = useState('')
  const [color, setColor] = useState(STAGE_COLORS[7])
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 50) }, [open])
  useEffect(() => {
    if (!open) return
    const handle = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) { setOpen(false); setLabel('') }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  function confirm() {
    if (!label.trim()) return
    onAdd(label.trim(), color)
    setLabel(''); setColor(STAGE_COLORS[7]); setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative flex-shrink-0">
      <button
        onClick={() => setOpen(v => !v)}
        className={clsx(
          'flex items-center gap-1.5 h-7 px-3 rounded-lg text-xs font-medium border transition-colors',
          open ? 'border-green-500 bg-green-50 text-green-800' : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50'
        )}
      >
        <Plus size={13} /> Nova coluna
      </button>

      {open && (
        <div className="absolute top-9 left-0 z-50 bg-white border border-gray-200 rounded-xl shadow-xl p-3 w-56">
          <div className="absolute -top-1.5 left-4 w-3 h-3 bg-white border-l border-t border-gray-200 rotate-45" />
          <p className="text-xs font-semibold text-gray-700 mb-2">Nova etapa</p>
          <input
            ref={inputRef} value={label} onChange={e => setLabel(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') confirm(); if (e.key === 'Escape') { setOpen(false); setLabel('') } }}
            placeholder="Nome da etapa..."
            className="w-full h-8 border border-gray-200 rounded-lg px-2.5 text-xs text-gray-900 outline-none focus:border-green-400 transition-colors mb-3"
          />
          <p className="text-xs text-gray-400 mb-1.5">Cor</p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {STAGE_COLORS.map(c => <ColorDot key={c} color={c} selected={color === c} onClick={() => setColor(c)} />)}
          </div>
          {label && (
            <div className="flex items-center gap-2 px-2 py-1.5 bg-gray-50 rounded-lg mb-3">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
              <span className="text-xs text-gray-600 truncate">{label}</span>
            </div>
          )}
          <div className="flex gap-1.5">
            <button onClick={confirm} disabled={!label.trim()}
              className="flex-1 h-7 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 disabled:opacity-40 hover:opacity-90 transition-opacity"
              style={{ background: '#1A6B3C' }}>
              <Check size={12} /> Criar
            </button>
            <button onClick={() => { setOpen(false); setLabel('') }}
              className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
              <X size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Main PipelineView ─────────────────────────────────────────────────────
export default function PipelineView({ deals, stages, onDealClick, onStagesChange }: PipelineViewProps) {
  const [localDeals, setLocalDeals] = useState<Deal[]>(deals)
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => { setLocalDeals(deals) }, [deals])

  const activeDeal = activeId ? localDeals.find(d => d.id === activeId) ?? null : null

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  )

  function findStageOfDeal(dealId: string) {
    return localDeals.find(d => d.id === dealId)?.stage ?? null
  }

  function handleDragStart({ active }: DragStartEvent) {
    setActiveId(String(active.id))
  }

  function handleDragOver({ active, over }: DragOverEvent) {
    if (!over) return
    const activeStage = findStageOfDeal(String(active.id))
    // over.id can be a deal id or a stage id
    const overDeal = localDeals.find(d => d.id === String(over.id))
    const overStage = overDeal ? overDeal.stage : String(over.id)

    if (activeStage !== overStage) {
      setLocalDeals(ds => ds.map(d => d.id === String(active.id) ? { ...d, stage: overStage } : d))
    }
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null)
    if (!over) return
    const activeStage = findStageOfDeal(String(active.id))
    const overDeal = localDeals.find(d => d.id === String(over.id))
    const overStage = overDeal ? overDeal.stage : String(over.id)

    if (activeStage === overStage) {
      // Reorder within same column
      setLocalDeals(ds => {
        const colDeals = ds.filter(d => d.stage === activeStage)
        const rest = ds.filter(d => d.stage !== activeStage)
        const oldIdx = colDeals.findIndex(d => d.id === String(active.id))
        const newIdx = colDeals.findIndex(d => d.id === String(over.id))
        if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
          return [...rest, ...arrayMove(colDeals, oldIdx, newIdx)]
        }
        return ds
      })
    }
  }

  function moveDeal(dealId: string, stageId: string) {
    setLocalDeals(ds => ds.map(d => d.id === dealId ? { ...d, stage: stageId } : d))
  }

  function deleteDeal(dealId: string) {
    setLocalDeals(ds => ds.filter(d => d.id !== dealId))
  }

  function addStage(label: string, color: string) {
    onStagesChange([...stages, { id: `stage_${Date.now()}`, label, color }])
  }

  function renameStage(id: string, label: string, color: string) {
    onStagesChange(stages.map(s => s.id === id ? { ...s, label, color } : s))
  }

  function deleteStage(id: string) {
    if (stages.length <= 2) return
    onStagesChange(stages.filter(s => s.id !== id))
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Top action bar */}
      <div className="flex items-center gap-2 px-4 pt-3 pb-0 flex-shrink-0">
        <AddColumnButton onAdd={addStage} />
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 overflow-x-auto overflow-y-hidden px-4 py-3 flex gap-2.5">
          {stages.map(stage => {
            const stageDeals = localDeals.filter(d => d.stage === stage.id)
            return (
              <DroppableColumn
                key={stage.id}
                stage={stage}
                deals={stageDeals}
                stages={stages}
                activeId={activeId}
                onDealClick={onDealClick}
                onMoveToStage={moveDeal}
                onDeleteDeal={deleteDeal}
                onRename={(label, color) => renameStage(stage.id, label, color)}
                onDelete={() => deleteStage(stage.id)}
                canDelete={stages.length > 2}
              />
            )
          })}
        </div>

        <DragOverlay dropAnimation={{ duration: 150, easing: 'ease' }}>
          {activeDeal ? <StaticCard deal={activeDeal} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
