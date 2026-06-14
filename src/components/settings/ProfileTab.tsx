'use client'
import { useState } from 'react'
import { Camera, Eye, EyeOff } from 'lucide-react'
import { UserProfile } from '@/types'

interface ProfileTabProps {
  profile: UserProfile
  onChange: (p: UserProfile) => void
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      {children}
    </div>
  )
}

const inputCls = "h-8 border border-gray-200 rounded-lg px-3 text-xs text-gray-900 outline-none focus:border-gray-400 bg-gray-50 focus:bg-white transition-colors w-full"

export default function ProfileTab({ profile, onChange }: ProfileTabProps) {
  const [showPass, setShowPass] = useState(false)
  const [pass, setPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')

  const set = (key: keyof UserProfile, val: string) => onChange({ ...profile, [key]: val })

  return (
    <div className="flex flex-col gap-6">
      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0"
            style={{ background: profile.avatarColor }}
          >
            {profile.avatarInitials}
          </div>
          <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
            <Camera size={12} className="text-gray-500" />
          </button>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{profile.name}</p>
          <p className="text-xs text-gray-400">{profile.role}</p>
          <div className="flex gap-1.5 mt-2">
            {['#1A6B3C','#1D4ED8','#7C3AED','#B45309','#DC2626','#0E7490'].map(c => (
              <button
                key={c}
                onClick={() => set('avatarColor', c)}
                className="w-5 h-5 rounded-full border-2 transition-all"
                style={{
                  background: c,
                  borderColor: profile.avatarColor === c ? '#111' : 'transparent',
                  transform: profile.avatarColor === c ? 'scale(1.15)' : 'scale(1)',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Info pessoal */}
      <div>
        <p className="text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wide">Informações pessoais</p>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nome completo">
            <input className={inputCls} value={profile.name} onChange={e => set('name', e.target.value)} />
          </Field>
          <Field label="Cargo">
            <input className={inputCls} value={profile.role} onChange={e => set('role', e.target.value)} />
          </Field>
          <Field label="E-mail">
            <input type="email" className={inputCls} value={profile.email} onChange={e => set('email', e.target.value)} />
          </Field>
          <Field label="Telefone">
            <input className={inputCls} value={profile.phone} onChange={e => set('phone', e.target.value)} />
          </Field>
          <Field label="Fuso horário">
            <select className={inputCls} value={profile.timezone} onChange={e => set('timezone', e.target.value)}>
              <option value="America/Sao_Paulo">Brasília (GMT-3)</option>
              <option value="America/Manaus">Manaus (GMT-4)</option>
              <option value="America/Belem">Belém (GMT-3)</option>
              <option value="America/Fortaleza">Fortaleza (GMT-3)</option>
              <option value="UTC">UTC (GMT+0)</option>
            </select>
          </Field>
          <Field label="Idioma">
            <select className={inputCls} value={profile.language} onChange={e => set('language', e.target.value)}>
              <option value="pt-BR">Português (Brasil)</option>
              <option value="en-US">English (US)</option>
              <option value="es">Español</option>
            </select>
          </Field>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Senha */}
      <div>
        <p className="text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wide">Alterar senha</p>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nova senha">
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                className={inputCls + ' pr-8'}
                placeholder="••••••••"
                value={pass}
                onChange={e => setPass(e.target.value)}
              />
              <button onClick={() => setShowPass(v => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPass ? <EyeOff size={13}/> : <Eye size={13}/>}
              </button>
            </div>
          </Field>
          <Field label="Confirmar senha">
            <input
              type={showPass ? 'text' : 'password'}
              className={inputCls + (confirmPass && confirmPass !== pass ? ' border-red-300 focus:border-red-400' : '')}
              placeholder="••••••••"
              value={confirmPass}
              onChange={e => setConfirmPass(e.target.value)}
            />
          </Field>
        </div>
        {confirmPass && confirmPass !== pass && (
          <p className="text-xs text-red-500 mt-1.5">As senhas não coincidem</p>
        )}
        {confirmPass && confirmPass === pass && pass.length >= 8 && (
          <p className="text-xs text-green-600 mt-1.5">✓ Senha válida</p>
        )}
      </div>
    </div>
  )
}
