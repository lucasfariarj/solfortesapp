'use client'
import { useState } from 'react'
import { Plus, Trash2, Mail, Shield, Eye, TrendingUp } from 'lucide-react'
import { TeamMember } from '@/types'
import { ownerColors } from '@/lib/utils'
import clsx from 'clsx'

interface TeamTabProps {
  members: TeamMember[]
  onChange: (members: TeamMember[]) => void
}

const roleConfig = {
  admin:        { label: 'Admin',        icon: Shield,    cls: 'bg-purple-100 text-purple-800' },
  vendedor:     { label: 'Vendedor',     icon: TrendingUp,cls: 'bg-blue-100 text-blue-800' },
  visualizador: { label: 'Visualizador', icon: Eye,       cls: 'bg-gray-100 text-gray-700' },
}

export default function TeamTab({ members, onChange }: TeamTabProps) {
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<TeamMember['role']>('vendedor')
  const [inviteSent, setInviteSent] = useState(false)

  function setRole(id: string, role: TeamMember['role']) {
    onChange(members.map(m => m.id === id ? { ...m, role } : m))
  }

  function toggleActive(id: string) {
    onChange(members.map(m => m.id === id ? { ...m, active: !m.active } : m))
  }

  function remove(id: string) {
    onChange(members.filter(m => m.id !== id))
  }

  function sendInvite() {
    if (!inviteEmail.trim()) return
    setInviteSent(true)
    setTimeout(() => { setInviteSent(false); setInviteEmail('') }, 2500)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Convidar */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">Convidar membro</p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Mail size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="email@empresa.com"
              value={inviteEmail}
              onChange={e => setInviteEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendInvite()}
              className="w-full h-8 border border-gray-200 rounded-lg pl-8 pr-3 text-xs bg-white outline-none focus:border-gray-400 transition-colors"
            />
          </div>
          <select
            value={inviteRole}
            onChange={e => setInviteRole(e.target.value as TeamMember['role'])}
            className="h-8 border border-gray-200 rounded-lg px-2 text-xs bg-white outline-none focus:border-gray-400 transition-colors"
          >
            <option value="vendedor">Vendedor</option>
            <option value="admin">Admin</option>
            <option value="visualizador">Visualizador</option>
          </select>
          <button
            onClick={sendInvite}
            className={clsx(
              'h-8 px-3 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all',
              inviteSent ? 'bg-green-600 text-white' : 'text-white hover:opacity-90'
            )}
            style={{ background: inviteSent ? undefined : '#1A6B3C' }}
          >
            <Plus size={13} />
            {inviteSent ? 'Enviado!' : 'Convidar'}
          </button>
        </div>
      </div>

      {/* Lista de membros */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Membros ({members.length})</p>
          <p className="text-xs text-gray-400">{members.filter(m => m.active).length} ativos</p>
        </div>

        <div className="flex flex-col gap-1.5">
          {members.map(member => {
            const c = ownerColors[member.color] ?? ownerColors.blue
            const role = roleConfig[member.role]
            const RoleIcon = role.icon

            return (
              <div
                key={member.id}
                className={clsx(
                  'flex items-center gap-3 border rounded-xl px-4 py-2.5 transition-colors',
                  member.active ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'
                )}
              >
                <div className={clsx('w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0', c.bg, c.text)}>
                  {member.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 truncate">{member.name}</p>
                  <p className="text-xs text-gray-400 truncate">{member.email}</p>
                </div>

                {/* Role selector */}
                <div className="flex gap-1 flex-shrink-0">
                  {(Object.keys(roleConfig) as TeamMember['role'][]).map(r => (
                    <button
                      key={r}
                      onClick={() => setRole(member.id, r)}
                      className={clsx(
                        'text-xs px-2 py-1 rounded-md transition-colors',
                        member.role === r ? roleConfig[r].cls + ' font-medium' : 'text-gray-400 hover:bg-gray-100'
                      )}
                    >
                      {roleConfig[r].label}
                    </button>
                  ))}
                </div>

                {/* Active toggle */}
                <button
                  onClick={() => toggleActive(member.id)}
                  className={clsx(
                    'w-9 h-5 rounded-full transition-colors flex-shrink-0 relative',
                    member.active ? 'bg-green-600' : 'bg-gray-200'
                  )}
                >
                  <div className={clsx(
                    'absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all',
                    member.active ? 'left-4' : 'left-0.5'
                  )} />
                </button>

                <button
                  onClick={() => remove(member.id)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Permissões */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Permissões por papel</p>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-4 py-2 text-gray-500 font-medium">Ação</th>
              {Object.values(roleConfig).map(r => (
                <th key={r.label} className="px-3 py-2 text-gray-500 font-medium text-center">{r.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ['Ver negócios', true, true, true],
              ['Criar negócios', true, true, false],
              ['Editar negócios', true, true, false],
              ['Excluir negócios', true, false, false],
              ['Gerenciar equipe', true, false, false],
              ['Ver relatórios', true, true, false],
              ['Configurações', true, false, false],
            ].map(([action, admin, vendor, viewer]) => (
              <tr key={String(action)} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                <td className="px-4 py-2 text-gray-700">{action}</td>
                {[admin, vendor, viewer].map((allowed, i) => (
                  <td key={i} className="px-3 py-2 text-center">
                    <span className={allowed ? 'text-green-600' : 'text-gray-200'}>
                      {allowed ? '✓' : '✕'}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
