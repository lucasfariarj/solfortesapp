'use client'
import { useState } from 'react'
import { GripVertical, Trash2, Plus, Check } from 'lucide-react'
import { PipelineStage } from '@/types'
import { STAGE_COLORS } from '@/lib/settings'
import clsx from 'clsx'

interface PipelineTabProps {
  stages: PipelineStage[]
  onChange: (stages: PipelineStage[]) => void
}

function ColorPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-6 h-6 rounded-md border border-gray-200 flex-shrink-0"
        style={{ background: value }}
      />
      {open && (
        <div className="absolute top-8 left-0 z-10 bg-white border border-gray-200 rounded-lg p-2 shadow-lg grid grid-cols-5 gap-1">
          {STAGE_COLORS.map(c => (
            <button
              key={c}
              onClick={() => { onChange(c); setOpen(false) }}
              className="w-6 h-6 rounded-md border-2 transition-all"
              style={{
                background: c,
                borderColor: value === c ? '#111' : 'transparent',
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function PipelineTab({ stages, onChange }: PipelineTabProps) {
  const [dragging, setDragging] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState<string | null>(null)

  function update(id: string, key: keyof PipelineStage, val: string | number) {
    onChange(stages.map(s => s.id === id ? { ...s, [key]: val } : s))
  }

  function remove(id: string) {
    if (stages.length <= 2) return
    onChange(stages.filter(s => s.id !== id).map((s, i) => ({ ...s, order: i })))
  }

  function addStage() {
    const newStage: PipelineStage = {
      id: `stage_${Date.now()}`,
      label: 'Nova etapa',
      color: STAGE_COLORS[stages.length % STAGE_COLORS.length],
      probability: 50,
      order: stages.length,
    }
    onChange([...stages, newStage])
  }

  function handleDrop(targetId: string) {
    if (!dragging || dragging === targetId) return
    const from = stages.findIndex(s => s.id === dragging)
    const to = stages.findIndex(s => s.id === targetId)
    const reordered = [...stages]
    const [moved] = reordered.splice(from, 1)
    reordered.splice(to, 0, moved)
    onChange(reordered.map((s, i) => ({ ...s, order: i })))
    setDragging(null)
    setDragOver(null)
  }

  const sorted = [...stages].sort((a, b) => a.order - b.order)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-900">Etapas do pipeline</p>
          <p className="text-xs text-gray-400 mt-0.5">Arraste para reordenar. Mínimo 2 etapas.</p>
        </div>
        <button
          onClick={addStage}
          className="h-7 px-3 rounded-lg text-xs font-medium flex items-center gap-1.5 text-white"
          style={{ background: '#1A6B3C' }}
        >
          <Plus size={13} /> Nova etapa
        </button>
      </div>

      {/* Preview do pipeline */}
      <div className="flex gap-1 mb-1 overflow-x-auto pb-1">
        {sorted.map(stage => (
          <div key={stage.id} className="flex-shrink-0 text-center" style={{ minWidth: 80 }}>
            <div className="h-1.5 rounded-full mb-1" style={{ background: stage.color }} />
            <p className="text-xs text-gray-500 truncate">{stage.label}</p>
          </div>
        ))}
      </div>

      {/* Stage rows */}
      <div className="flex flex-col gap-1.5">
        {sorted.map(stage => (
          <div
            key={stage.id}
            draggable
            onDragStart={() => setDragging(stage.id)}
            onDragOver={e => { e.preventDefault(); setDragOver(stage.id) }}
            onDrop={() => handleDrop(stage.id)}
            onDragEnd={() => { setDragging(null); setDragOver(null) }}
            className={clsx(
              'flex items-center gap-2.5 bg-gray-50 border rounded-lg px-3 py-2 transition-all',
              dragging === stage.id ? 'opacity-40' : '',
              dragOver === stage.id && dragging !== stage.id ? 'border-green-400 bg-green-50' : 'border-gray-200',
            )}
          >
            <GripVertical size={14} className="text-gray-300 cursor-grab flex-shrink-0" />

            <ColorPicker value={stage.color} onChange={c => update(stage.id, 'color', c)} />

            <input
              className="flex-1 text-xs font-medium text-gray-900 bg-transparent outline-none border-b border-transparent focus:border-gray-300 py-0.5 transition-colors"
              value={stage.label}
              onChange={e => update(stage.id, 'label', e.target.value)}
            />

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-xs text-gray-400">Prob.</span>
              <input
                type="number"
                min={0}
                max={100}
                className="w-12 h-6 border border-gray-200 rounded-md px-1.5 text-xs text-center text-gray-700 bg-white outline-none focus:border-gray-400"
                value={stage.probability}
                onChange={e => update(stage.id, 'probability', Number(e.target.value))}
              />
              <span className="text-xs text-gray-400">%</span>
            </div>

            <button
              onClick={() => remove(stage.id)}
              disabled={stages.length <= 2}
              className="w-6 h-6 flex items-center justify-center rounded-md text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5 text-xs text-amber-700">
        <strong>Atenção:</strong> Remover etapas que já possuem negócios irá mover esses negócios para a etapa anterior.
      </div>
    </div>
  )
}
