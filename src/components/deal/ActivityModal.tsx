'use client'
import { useState } from 'react'
import { X, AlignLeft, Bell, Phone, Mail, Calendar, MapPin, CheckSquare, MessageCircle, Briefcase } from 'lucide-react'
import { DealActivity, ActivityType } from '@/types'
import clsx from 'clsx'

const ACTIVITY_TYPES: { id: ActivityType; label: string; icon: React.ElementType }[] = [
  { id: 'ligacao',  label: 'Ligação',   icon: Phone },
  { id: 'email',    label: 'E-mail',    icon: Mail },
  { id: 'reuniao',  label: 'Reunião',   icon: Calendar },
  { id: 'visita',   label: 'Visita',    icon: MapPin },
  { id: 'tarefa',   label: 'Tarefa',    icon: CheckSquare },
  { id: 'whatsapp', label: 'WhatsApp',  icon: MessageCircle },
]

interface ActivityModalProps {
  open: boolean
  initial?: Partial<DealActivity>
  onSave: (a: Omit<DealActivity, 'id'>) => void
  onClose: () => void
}

const today = new Date()
const pad = (n: number) => String(n).padStart(2, '0')
const todayStr = `${pad(today.getDate())}/${pad(today.getMonth() + 1)}/${today.getFullYear()}`
const nowTime  = `${pad(today.getHours())}:${pad(today.getMinutes())}`

const emptyForm = {
  title: '',
  type: '' as ActivityType | '',
  date: todayStr,
  time: nowTime,
  allDay: false,
  owner: 'Carlos Silva',
  notes: '',
  notifyPlatform: true,
  notifyEmail: true,
  done: false,
}

export default function ActivityModal({ open, initial, onSave, onClose }: ActivityModalProps) {
  const [form, setForm] = useState({ ...emptyForm, ...initial })
  const [tab, setTab] = useState<'tarefa' | 'evento'>('tarefa')
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  if (!open) return null

  function set<K extends keyof typeof form>(key: K, val: (typeof form)[K]) {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: false }))
  }

  function handleSave() {
    const errs: Record<string, boolean> = {}
    if (!form.title.trim()) errs.title = true
    if (!form.type) errs.type = true
    if (Object.keys(errs).length) { setErrors(errs); return }

    onSave({
      title: form.title,
      type: form.type as ActivityType,
      date: form.date,
      time: form.allDay ? '' : form.time,
      owner: form.owner,
      notes: form.notes,
      notifyPlatform: form.notifyPlatform,
      notifyEmail: form.notifyEmail,
      done: form.done,
    })
    setForm(emptyForm)
    onClose()
  }

  const inputCls = (err?: boolean) => clsx(
    'w-full border rounded-lg px-3 text-xs outline-none transition-colors',
    err ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-teal-500'
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Title */}
        <div className="px-5 pt-5 pb-3">
          <input
            autoFocus
            placeholder="Título da sua atividade"
            value={form.title}
            onChange={e => set('title', e.target.value)}
            className={clsx(
              'w-full text-sm font-medium outline-none border rounded-lg px-3 py-2 transition-colors',
              errors.title ? 'border-red-400 placeholder-red-400' : 'border-gray-200 focus:border-teal-500'
            )}
          />
          {errors.title && <p className="text-xs text-red-500 mt-1">O título é obrigatório!</p>}
        </div>

        {/* Tarefa / Evento tabs */}
        <div className="flex px-5 gap-4 border-b border-gray-100 mb-4">
          {(['tarefa', 'evento'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={clsx(
                'text-xs font-medium pb-2 border-b-2 capitalize transition-colors',
                tab === t ? 'border-gray-800 text-gray-900' : 'border-transparent text-gray-400 hover:text-gray-700'
              )}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="px-5 flex flex-col gap-4 max-h-96 overflow-y-auto pb-2">
          {/* Date & time */}
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={form.date}
              onChange={e => set('date', e.target.value)}
              className={inputCls() + ' h-8 w-32'}
              placeholder="DD/MM/AAAA"
            />
            {!form.allDay && (
              <input
                type="time"
                value={form.time}
                onChange={e => set('time', e.target.value)}
                className={inputCls() + ' h-8 w-24'}
              />
            )}
            <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer ml-auto">
              <input
                type="checkbox"
                checked={form.allDay}
                onChange={e => set('allDay', e.target.checked)}
                className="w-3.5 h-3.5 accent-teal-600"
              />
              Dia inteiro
            </label>
          </div>

          {/* Tipo de atividade */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Briefcase size={13} className="text-gray-400" />
              <span className="text-xs font-medium text-gray-600">Tipo de atividade</span>
            </div>
            <select
              value={form.type}
              onChange={e => set('type', e.target.value as ActivityType)}
              className={inputCls(errors.type) + ' h-8'}
            >
              <option value="">Selecione um tipo</option>
              {ACTIVITY_TYPES.map(t => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
            {errors.type && <p className="text-xs text-red-500 mt-1">O tipo de atividade é obrigatório!</p>}
          </div>

          {/* Responsável */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-3.5 h-3.5 rounded-sm bg-gray-300 inline-block" />
              <span className="text-xs font-medium text-gray-600">Responsável</span>
            </div>
            <select
              value={form.owner}
              onChange={e => set('owner', e.target.value)}
              className={inputCls() + ' h-8'}
            >
              {['Carlos Silva', 'Rafael Mendes', 'Julia Prado', 'Lucas Barros'].map(o => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>

          {/* Observações */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <AlignLeft size={13} className="text-gray-400" />
              <span className="text-xs font-medium text-gray-600">Observações</span>
            </div>
            <textarea
              rows={3}
              placeholder="Escreva aqui alguma observação"
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              className={inputCls() + ' py-2 resize-none'}
            />
          </div>

          {/* Notificação */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Bell size={13} className="text-gray-400" />
              <span className="text-xs font-medium text-gray-600">Notificação</span>
            </div>
            <div className="flex gap-4">
              {([
                { key: 'notifyPlatform', label: 'Plataforma' },
                { key: 'notifyEmail',    label: 'E-mail' },
              ] as const).map(({ key, label }) => (
                <label key={key} className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form[key]}
                    onChange={e => set(key, e.target.checked)}
                    className="w-3.5 h-3.5 accent-teal-600"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between mt-2">
          <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
            <input
              type="checkbox"
              checked={form.done}
              onChange={e => set('done', e.target.checked)}
              className="w-3.5 h-3.5 accent-teal-600"
            />
            Marcar como concluído
          </label>
          <div className="flex gap-2">
            <button onClick={onClose} className="h-8 px-4 text-xs text-gray-500 hover:text-gray-700 transition-colors">
              Fechar
            </button>
            <button
              onClick={handleSave}
              className="h-8 px-4 rounded-lg text-xs font-semibold text-white transition-colors hover:opacity-90"
              style={{ background: '#1A6B3C' }}
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
