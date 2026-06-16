'use client'
import { useState } from 'react'
import { Plus, Phone, Mail, Calendar, MapPin, CheckSquare, MessageCircle, Check, ChevronDown, ChevronUp, Trash2 } from 'lucide-react'
import { DealActivity, ActivityType } from '@/types'
import ActivityModal from './ActivityModal'
import clsx from 'clsx'

const typeConfig: Record<ActivityType, { icon: React.ElementType; label: string; bg: string; color: string }> = {
  ligacao:  { icon: Phone,          label: 'Ligação',   bg: 'bg-teal-50',   color: 'text-teal-700' },
  email:    { icon: Mail,           label: 'E-mail',    bg: 'bg-blue-50',   color: 'text-blue-700' },
  reuniao:  { icon: Calendar,       label: 'Reunião',   bg: 'bg-amber-50',  color: 'text-amber-700' },
  visita:   { icon: MapPin,         label: 'Visita',    bg: 'bg-purple-50', color: 'text-purple-700' },
  tarefa:   { icon: CheckSquare,    label: 'Tarefa',    bg: 'bg-gray-50',   color: 'text-gray-700' },
  whatsapp: { icon: MessageCircle,  label: 'WhatsApp',  bg: 'bg-green-50',  color: 'text-green-700' },
}

interface ActivitiesCardProps {
  activities: DealActivity[]
  onChange: (acts: DealActivity[]) => void
}

export default function ActivitiesCard({ activities, onChange }: ActivitiesCardProps) {
  const [open, setOpen] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  function addActivity(a: Omit<DealActivity, 'id'>) {
    onChange([...activities, { ...a, id: `act_${Date.now()}` }])
  }

  function toggleDone(id: string) {
    onChange(activities.map(a => a.id === id ? { ...a, done: !a.done } : a))
  }

  function remove(id: string) {
    onChange(activities.filter(a => a.id !== id))
  }

  const pending = activities.filter(a => !a.done)
  const done    = activities.filter(a => a.done)

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden flex-1">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <button
            onClick={() => setOpen(v => !v)}
            className="flex items-center gap-2 text-xs font-semibold text-gray-800 hover:text-gray-600 transition-colors"
          >
            Atividades a fazer
            {open ? <ChevronUp size={13} className="text-gray-400" /> : <ChevronDown size={13} className="text-gray-400" />}
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-1.5 h-7 px-3 rounded-lg text-xs font-semibold text-white transition-colors hover:opacity-90"
            style={{ background: '#1A6B3C' }}
          >
            <Plus size={13} /> Nova atividade
          </button>
        </div>

        {open && (
          <div className="divide-y divide-gray-50">
            {activities.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 gap-2">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                  <span className="text-amber-500 text-lg">!</span>
                </div>
                <p className="text-xs text-gray-400">Nenhuma atividade encontrada</p>
                <button
                  onClick={() => setModalOpen(true)}
                  className="text-xs text-teal-600 hover:underline mt-1"
                >
                  Adicionar atividade
                </button>
              </div>
            )}

            {/* Pending */}
            {pending.map(act => {
              const cfg = typeConfig[act.type]
              const Icon = cfg.icon
              return (
                <div key={act.id} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors group">
                  <div className={clsx('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5', cfg.bg)}>
                    <Icon size={14} className={cfg.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900 leading-snug">{act.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {cfg.label} · {act.date}{act.time ? `, ${act.time}` : ''} · {act.owner}
                    </p>
                    {act.notes && <p className="text-xs text-gray-400 mt-0.5 italic">{act.notes}</p>}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => toggleDone(act.id)}
                      title="Marcar como concluído"
                      className="w-6 h-6 rounded-md flex items-center justify-center text-gray-300 hover:text-green-600 hover:bg-green-50 transition-colors"
                    >
                      <Check size={13} />
                    </button>
                    <button
                      onClick={() => remove(act.id)}
                      className="w-6 h-6 rounded-md flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              )
            })}

            {/* Done */}
            {done.length > 0 && (
              <div className="px-4 py-2">
                <p className="text-xs text-gray-400 mb-2">Concluídas ({done.length})</p>
                {done.map(act => {
                  const cfg = typeConfig[act.type]
                  const Icon = cfg.icon
                  return (
                    <div key={act.id} className="flex items-center gap-3 py-2 opacity-50 hover:opacity-80 transition-opacity group">
                      <div className={clsx('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0', cfg.bg)}>
                        <Icon size={13} className={cfg.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 line-through leading-snug">{act.title}</p>
                        <p className="text-xs text-gray-400">{act.date} · {act.owner}</p>
                      </div>
                      <button
                        onClick={() => toggleDone(act.id)}
                        className="opacity-0 group-hover:opacity-100 w-5 h-5 rounded bg-green-100 flex items-center justify-center"
                      >
                        <Check size={11} className="text-green-600" />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <ActivityModal
        open={modalOpen}
        onSave={addActivity}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
