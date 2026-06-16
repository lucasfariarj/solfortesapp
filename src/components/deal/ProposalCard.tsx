'use client'
import { useState } from 'react'
import { Paperclip, DollarSign, Globe, Check, ChevronDown, ChevronUp, Upload, X } from 'lucide-react'
import { DealProposal } from '@/types'

interface ProposalCardProps {
  proposal: DealProposal
  onChange: (p: DealProposal) => void
}

function AttachmentRow({
  label,
  filename,
  onUpload,
  onRemove,
}: {
  label: string
  filename?: string
  onUpload: (name: string) => void
  onRemove: () => void
}) {
  function handleClick() {
    // Simula upload com nome fictício
    const fakeNames: Record<string, string> = {
      'Proposta fechada':        'proposta_cliente.pdf',
      'Documentação do Cliente': 'documentos_rg_cpf.pdf',
      'Conta de energia':        'conta_energia_mai.pdf',
      'Contrato assinado':       'contrato_assinado.pdf',
    }
    onUpload(fakeNames[label] ?? 'arquivo.pdf')
  }

  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
      <div className="flex items-center gap-2.5">
        <Paperclip size={13} className="text-gray-400 flex-shrink-0" />
        <span className="text-xs text-gray-600">{label}</span>
      </div>

      {filename ? (
        <div className="flex items-center gap-2">
          <span className="text-xs text-teal-700 flex items-center gap-1">
            <Check size={11} className="text-green-600" />
            {filename}
          </span>
          <button
            onClick={onRemove}
            className="w-5 h-5 rounded flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
          >
            <X size={11} />
          </button>
        </div>
      ) : (
        <button
          onClick={handleClick}
          className="flex items-center gap-1.5 h-7 px-3 rounded-lg text-xs font-semibold text-white transition-colors hover:opacity-90"
          style={{ background: '#1A6B3C' }}
        >
          <Upload size={11} /> Anexar aqui
        </button>
      )}
    </div>
  )
}

export default function ProposalCard({ proposal, onChange }: ProposalCardProps) {
  const [open, setOpen] = useState(true)
  const [editingValue, setEditingValue] = useState(false)
  const [valueDraft, setValueDraft] = useState(String(proposal.value))

  function saveValue() {
    onChange({ ...proposal, value: Number(valueDraft) || 0 })
    setEditingValue(false)
  }

  function updateAttachment(id: string, filename?: string) {
    onChange({
      ...proposal,
      attachments: proposal.attachments.map(a => a.id === id ? { ...a, filename } : a),
    })
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
      >
        <span className="text-xs font-semibold text-gray-800">Propostas e documentos</span>
        {open ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
      </button>

      {open && (
        <div className="px-4 pb-3">
          {/* No important fields message */}
          <p className="text-xs text-gray-400 text-center py-2 mb-2">
            Nenhum campo importante encontrado para esta etapa
          </p>

          <div className="border-t border-gray-100 pt-3">
            <p className="text-xs font-semibold text-gray-700 mb-2">Outros campos</p>

            {/* Origem */}
            <div className="flex items-center gap-2.5 py-2 border-b border-gray-50 group">
              <Check size={13} className="text-teal-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-0.5">Origem</p>
                <input
                  className="w-36 border border-gray-200 rounded-md px-2 h-7 text-xs text-gray-800 bg-gray-50 outline-none focus:border-teal-500 focus:bg-white transition-colors"
                  value={proposal.origin}
                  onChange={e => onChange({ ...proposal, origin: e.target.value })}
                />
              </div>
            </div>

            {/* Valor do Projeto */}
            <div className="flex items-center gap-2.5 py-2 border-b border-gray-50 group">
              <DollarSign size={13} className="text-teal-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-0.5">Valor do Projeto</p>
                {editingValue ? (
                  <input
                    autoFocus
                    type="number"
                    className="w-36 border border-teal-400 rounded-md px-2 h-7 text-xs text-gray-800 bg-white outline-none"
                    value={valueDraft}
                    onChange={e => setValueDraft(e.target.value)}
                    onBlur={saveValue}
                    onKeyDown={e => { if (e.key === 'Enter') saveValue() }}
                  />
                ) : (
                  <button
                    onClick={() => { setValueDraft(String(proposal.value)); setEditingValue(true) }}
                    className="w-36 border border-gray-200 rounded-md px-2 h-7 text-xs text-gray-800 bg-gray-50 text-left hover:border-teal-400 transition-colors"
                  >
                    {proposal.value > 0
                      ? `R$ ${proposal.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                      : 'R$ 0,00'}
                  </button>
                )}
              </div>
            </div>

            {/* Attachments */}
            {proposal.attachments.map(att => (
              <AttachmentRow
                key={att.id}
                label={att.label}
                filename={att.filename}
                onUpload={name => updateAttachment(att.id, name)}
                onRemove={() => updateAttachment(att.id, undefined)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
