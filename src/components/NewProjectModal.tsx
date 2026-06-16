'use client'
import { useState, useEffect, useRef } from 'react'
import { X, User, ChevronDown, Check, AlertCircle, Building2, Phone, Mail, Hash, MapPin, Tag, Globe } from 'lucide-react'
import { StageConfig, Deal, Contact } from '@/types'
import { initialContacts } from '@/lib/data'
import { ownerColors } from '@/lib/utils'
import clsx from 'clsx'

interface NewProjectModalProps {
  open: boolean
  stages: StageConfig[]
  onClose: () => void
  onSave: (deal: Omit<Deal, 'id'>) => void
}

const ORIGINS = ['Google', 'Instagram', 'Facebook', 'Indicação', 'LinkedIn', 'Site', 'WhatsApp', 'Outro']
const TAGS    = ['Software', 'Serviço', 'Cloud', 'Analytics', 'Urgente', '🔥 Quente']
const OWNERS  = [
  { name: 'Rafael Mendes',     initials: 'RM', color: 'teal' },
  { name: 'Julia Prado',       initials: 'JP', color: 'purple' },
  { name: 'Carlos Silva',      initials: 'CS', color: 'blue' },
  { name: 'Ana Lima',          initials: 'AL', color: 'coral' },
  { name: 'Fernando Oliveira', initials: 'FO', color: 'green' },
]

const inputCls = (err?: boolean) => clsx(
  'w-full h-9 border rounded-lg px-3 text-xs text-gray-900 outline-none transition-colors bg-white',
  err
    ? 'border-red-400 focus:border-red-500 placeholder-red-300'
    : 'border-gray-200 focus:border-teal-500'
)

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}

function SelectDropdown({
  value, options, placeholder, onChange, err,
}: { value: string; options: string[]; placeholder: string; onChange: (v: string) => void; err?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className={clsx(
          'w-full h-9 border rounded-lg px-3 text-xs flex items-center justify-between transition-colors bg-white',
          err ? 'border-red-400' : open ? 'border-teal-500' : 'border-gray-200 hover:border-gray-300',
          value ? 'text-gray-900' : 'text-gray-400'
        )}
      >
        {value || placeholder}
        <ChevronDown size={13} className={clsx('text-gray-400 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-1 max-h-48 overflow-y-auto">
          {options.map(opt => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setOpen(false) }}
              className="w-full flex items-center justify-between px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {opt}
              {value === opt && <Check size={12} className="text-teal-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Stage progress bar
function StageProgress({ stages, currentStage, onSelect }: {
  stages: StageConfig[]; currentStage: string; onSelect: (id: string) => void
}) {
  const idx = stages.findIndex(s => s.id === currentStage)
  return (
    <div className="flex items-center gap-0.5">
      {stages.map((stage, i) => (
        <button
          key={stage.id}
          onClick={() => onSelect(stage.id)}
          title={stage.label}
          className="h-2 flex-1 rounded-full transition-all hover:opacity-80"
          style={{ background: i <= idx ? stage.color : '#E5E7EB' }}
        />
      ))}
    </div>
  )
}

// Similar client card
function SimilarClientCard({ contact, onSelect }: { contact: Contact; onSelect: () => void }) {
  const c = ownerColors[contact.color] ?? ownerColors.blue
  return (
    <button
      onClick={onSelect}
      className="w-full flex items-center gap-2.5 px-3 py-2.5 border border-gray-200 rounded-xl hover:border-teal-400 hover:bg-teal-50/40 transition-all text-left group"
    >
      <div className={clsx('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0', c.bg, c.text)}>
        {contact.initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-gray-900 truncate">{contact.name}</p>
        <p className="text-xs text-gray-400 truncate">{contact.company}</p>
      </div>
      <span className="text-xs text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        Usar →
      </span>
    </button>
  )
}

const empty = {
  projectName: '',
  description: '',
  stage: '',
  tag: '',
  origin: '',
  clientName: '',
  clientEmail: '',
  clientCompany: '',
  clientDocument: '',
  clientPhone: '',
  clientCity: '',
  owner: OWNERS[0].name,
}

export default function NewProjectModal({ open, stages, onClose, onSave }: NewProjectModalProps) {
  const [form, setForm] = useState({ ...empty, stage: stages[0]?.id ?? '' })
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [clientSearch, setClientSearch] = useState('')

  // Reset on open
  useEffect(() => {
    if (open) setForm({ ...empty, stage: stages[0]?.id ?? '' })
    setErrors({})
    setClientSearch('')
  }, [open, stages])

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])

  if (!open) return null

  const set = (key: keyof typeof form) => (val: string) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: false }))
  }

  // Similar clients: filter by name search or company
  const similarClients = clientSearch.trim().length >= 1
    ? initialContacts.filter(c =>
        c.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
        (c.company ?? '').toLowerCase().includes(clientSearch.toLowerCase())
      )
    : []

  function fillFromContact(contact: Contact) {
    setForm(f => ({
      ...f,
      clientName: contact.name,
      clientEmail: contact.email,
      clientCompany: contact.company ?? '',
    }))
    setClientSearch('')
    setErrors(e => ({ ...e, clientName: false, clientPhone: false }))
  }

  function validate() {
    const errs: Record<string, boolean> = {}
    if (!form.projectName.trim()) errs.projectName = true
    if (!form.clientName.trim())  errs.clientName = true
    if (!form.clientPhone.trim()) errs.clientPhone = true
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleSave() {
    if (!validate()) return
    const owner = OWNERS.find(o => o.name === form.owner) ?? OWNERS[0]
    onSave({
      title: form.projectName,
      company: form.clientCompany || form.clientName,
      value: 0,
      stage: form.stage || stages[0]?.id,
      owner: owner.name,
      ownerInitials: owner.initials,
      ownerColor: owner.color,
      tags: form.tag ? [form.tag] : [],
      dueDate: 'Sem prazo',
    })
    onClose()
  }

  const selectedOwner = OWNERS.find(o => o.name === form.owner) ?? OWNERS[0]
  const ownerC = ownerColors[selectedOwner.color] ?? ownerColors.blue

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        style={{ width: 860, maxHeight: '90vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-base font-semibold text-gray-900">Novo Projeto</h2>
          <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Body — 3 columns */}
        <div className="flex flex-1 overflow-hidden divide-x divide-gray-100">

          {/* ── Col 1: Projeto ── */}
          <div className="flex flex-col gap-4 px-6 py-5 overflow-y-auto" style={{ width: 280, flexShrink: 0 }}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-teal-700">Projeto</h3>
              {/* Owner avatar */}
              <div className="relative group">
                <div className={clsx('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer', ownerC.bg, ownerC.text)}>
                  {selectedOwner.initials}
                </div>
                <div className="absolute right-0 top-9 bg-white border border-gray-200 rounded-xl shadow-lg py-1 w-44 z-50 hidden group-hover:block">
                  {OWNERS.map(o => {
                    const c = ownerColors[o.color] ?? ownerColors.blue
                    return (
                      <button key={o.name} onClick={() => set('owner')(o.name)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-50 transition-colors">
                        <div className={clsx('w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0', c.bg, c.text)}>{o.initials}</div>
                        <span className="text-gray-700 truncate">{o.name}</span>
                        {form.owner === o.name && <Check size={11} className="text-teal-600 ml-auto flex-shrink-0" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <Field label="Nome do Projeto" required>
              <input
                placeholder="Nome do projeto"
                value={form.projectName}
                onChange={e => set('projectName')(e.target.value)}
                className={inputCls(errors.projectName)}
              />
              {errors.projectName && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} /> Nome é obrigatório!</p>}
            </Field>

            <Field label="Descrição">
              <textarea
                rows={3}
                placeholder="Escreva aqui"
                value={form.description}
                onChange={e => set('description')(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-900 outline-none focus:border-teal-500 resize-none bg-white transition-colors"
              />
            </Field>

            {/* Stage selector */}
            <Field label="Funil / Etapa">
              <SelectDropdown
                value={stages.find(s => s.id === form.stage)?.label ?? ''}
                options={stages.map(s => s.label)}
                placeholder="Selecione uma etapa"
                onChange={label => {
                  const s = stages.find(s => s.label === label)
                  if (s) set('stage')(s.id)
                }}
              />
              <StageProgress
                stages={stages}
                currentStage={form.stage}
                onSelect={set('stage')}
              />
            </Field>

            <Field label="Etiqueta">
              <SelectDropdown
                value={form.tag}
                options={TAGS}
                placeholder="Selecione uma opção"
                onChange={set('tag')}
              />
            </Field>

            <Field label="Origem">
              <SelectDropdown
                value={form.origin}
                options={ORIGINS}
                placeholder="Selecione uma opção"
                onChange={set('origin')}
              />
            </Field>
          </div>

          {/* ── Col 2: Cliente ── */}
          <div className="flex flex-col gap-4 px-6 py-5 overflow-y-auto" style={{ width: 280, flexShrink: 0 }}>
            <h3 className="text-sm font-semibold text-teal-700">Cliente</h3>

            <Field label="Nome do Cliente" required>
              <input
                placeholder="Digite o nome do cliente"
                value={form.clientName}
                onChange={e => { set('clientName')(e.target.value); setClientSearch(e.target.value) }}
                className={inputCls(errors.clientName)}
              />
              {errors.clientName && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} /> Nome é obrigatório!</p>}
            </Field>

            <Field label="Email do Cliente">
              <input
                type="email"
                placeholder="Digite o email do cliente"
                value={form.clientEmail}
                onChange={e => set('clientEmail')(e.target.value)}
                className={inputCls()}
              />
            </Field>

            <Field label="Nome da Empresa">
              <input
                placeholder="Digite o nome da empresa"
                value={form.clientCompany}
                onChange={e => set('clientCompany')(e.target.value)}
                className={inputCls()}
              />
            </Field>

            <Field label="CNPJ/CPF">
              <input
                placeholder=""
                value={form.clientDocument}
                onChange={e => set('clientDocument')(e.target.value)}
                className={inputCls()}
              />
            </Field>

            <Field label="Telefone Celular" required>
              <input
                type="tel"
                placeholder="(00) 00000-0000"
                value={form.clientPhone}
                onChange={e => set('clientPhone')(e.target.value)}
                className={inputCls(errors.clientPhone)}
              />
              {errors.clientPhone && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} /> Telefone é obrigatório!</p>}
            </Field>

            <Field label="Cidade">
              <input
                placeholder="Cidade (UF)"
                value={form.clientCity}
                onChange={e => set('clientCity')(e.target.value)}
                className={inputCls()}
              />
            </Field>
          </div>

          {/* ── Col 3: Clientes similares ── */}
          <div className="flex flex-col gap-3 px-6 py-5 flex-1 overflow-y-auto min-w-0">
            <h3 className="text-sm font-semibold text-teal-700">Clientes similares</h3>

            {similarClients.length === 0 && (
              <div className="flex flex-col items-center justify-center flex-1 gap-2 py-8">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <User size={18} className="text-gray-400" />
                </div>
                <p className="text-xs text-gray-400 text-center">
                  {clientSearch.trim()
                    ? 'Nenhum cliente encontrado'
                    : 'Digite o nome do cliente para buscar similares'}
                </p>
              </div>
            )}

            {similarClients.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="text-xs text-gray-400">{similarClients.length} encontrado{similarClients.length > 1 ? 's' : ''}</p>
                {similarClients.map(contact => (
                  <SimilarClientCard
                    key={contact.id}
                    contact={contact}
                    onSelect={() => fillFromContact(contact)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 flex-shrink-0">
          <button onClick={onClose} className="h-9 px-5 rounded-lg text-sm text-gray-500 hover:text-gray-700 transition-colors">
            Fechar
          </button>
          <button
            onClick={handleSave}
            className="h-9 px-6 rounded-lg text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{ background: '#1A6B3C' }}
          >
            Cadastrar
          </button>
        </div>
      </div>
    </div>
  )
}
