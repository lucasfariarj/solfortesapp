'use client'
import { useState } from 'react'
import { User, Building2, Hash, Phone, Mail, MapPin, ChevronDown, ChevronUp, Pencil, Check } from 'lucide-react'
import { DealClient } from '@/types'

interface ClientCardProps {
  client: DealClient
  onChange: (c: DealClient) => void
}

function Field({
  icon: Icon,
  label,
  value,
  placeholder,
  type = 'text',
  onSave,
}: {
  icon: React.ElementType
  label: string
  value?: string
  placeholder: string
  type?: string
  onSave: (v: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value ?? '')

  function save() {
    onSave(draft)
    setEditing(false)
  }

  return (
    <div className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0 group">
      <Icon size={14} className="text-gray-400 flex-shrink-0" />
      {editing ? (
        <div className="flex-1 flex items-center gap-1.5">
          <input
            autoFocus
            type={type}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setEditing(false) }}
            className="flex-1 text-xs border-b border-teal-500 outline-none py-0.5 text-gray-800 bg-transparent"
          />
          <button onClick={save} className="text-teal-600 hover:text-teal-800">
            <Check size={13} />
          </button>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-between min-w-0">
          {value ? (
            <span className="text-xs text-teal-700 truncate">{value}</span>
          ) : (
            <span className="text-xs text-gray-400">{placeholder}</span>
          )}
          <button
            onClick={() => { setDraft(value ?? ''); setEditing(true) }}
            className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-700 transition-all ml-2"
          >
            <Pencil size={12} />
          </button>
        </div>
      )}
    </div>
  )
}

export default function ClientCard({ client, onChange }: ClientCardProps) {
  const [open, setOpen] = useState(true)
  const set = (key: keyof DealClient) => (v: string) => onChange({ ...client, [key]: v || undefined })

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
      >
        <span className="text-xs font-semibold text-gray-800">Dados do cliente</span>
        {open ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
      </button>

      {open && (
        <div className="px-4 pb-3">
          <Field icon={User}      label="Nome"     value={client.name}     placeholder="Adicionar nome"     onSave={set('name')} />
          <Field icon={Building2} label="Empresa"  value={client.company}  placeholder="Adicionar empresa"  onSave={set('company')} />
          <Field icon={Hash}      label="CPF/CNPJ" value={client.document} placeholder="Adicionar CPF/CNPJ" onSave={set('document')} />
          <Field icon={Phone}     label="Telefone" value={client.phone}    placeholder="Adicionar telefone" type="tel" onSave={set('phone')} />
          <Field icon={Mail}      label="E-mail"   value={client.email}    placeholder="Adicionar e-mail"   type="email" onSave={set('email')} />
          <Field icon={MapPin}    label="Cidade"   value={client.city}     placeholder="Adicionar cidade"   onSave={set('city')} />
        </div>
      )}
    </div>
  )
}
