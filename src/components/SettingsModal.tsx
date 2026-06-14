'use client'
import { useState, useEffect } from 'react'
import { X, User, Kanban, Users, Bell, Palette, Check } from 'lucide-react'
import { AppSettings } from '@/types'
import { defaultSettings } from '@/lib/settings'
import ProfileTab from './settings/ProfileTab'
import PipelineTab from './settings/PipelineTab'
import TeamTab from './settings/TeamTab'
import NotificationsTab from './settings/NotificationsTab'
import AppearanceTab from './settings/AppearanceTab'
import clsx from 'clsx'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
}

const tabs = [
  { id: 'profile',       label: 'Perfil',          icon: User },
  { id: 'pipeline',      label: 'Pipeline',         icon: Kanban },
  { id: 'team',          label: 'Equipe',           icon: Users },
  { id: 'notifications', label: 'Notificações',     icon: Bell },
  { id: 'appearance',    label: 'Aparência',        icon: Palette },
] as const

type TabId = typeof tabs[number]['id']

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<TabId>('profile')
  const [settings, setSettings] = useState<AppSettings>(defaultSettings)
  const [saved, setSaved] = useState(false)

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  function save() {
    // Aqui conectaria ao Supabase/API
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
      <div
        className="bg-white rounded-2xl shadow-2xl flex overflow-hidden"
        style={{ width: 780, maxHeight: '88vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Left nav */}
        <div className="w-44 bg-gray-50 border-r border-gray-200 flex flex-col flex-shrink-0 py-4">
          <div className="px-4 mb-4">
            <p className="text-xs font-semibold text-gray-900">Configurações</p>
            <p className="text-xs text-gray-400 mt-0.5">CRM App</p>
          </div>
          <nav className="flex flex-col gap-0.5 px-2 flex-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={clsx(
                  'flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left',
                  activeTab === id
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
                )}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </nav>

          {/* User quick info */}
          <div className="px-3 pt-4 border-t border-gray-200 mx-2">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ background: settings.profile.avatarColor }}
              >
                {settings.profile.avatarInitials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-800 truncate">{settings.profile.name}</p>
                <p className="text-xs text-gray-400 truncate">{settings.profile.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
            <p className="text-sm font-semibold text-gray-900">
              {tabs.find(t => t.id === activeTab)?.label}
            </p>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {activeTab === 'profile' && (
              <ProfileTab
                profile={settings.profile}
                onChange={profile => setSettings(s => ({ ...s, profile }))}
              />
            )}
            {activeTab === 'pipeline' && (
              <PipelineTab
                stages={settings.stages}
                onChange={stages => setSettings(s => ({ ...s, stages }))}
              />
            )}
            {activeTab === 'team' && (
              <TeamTab
                members={settings.team}
                onChange={team => setSettings(s => ({ ...s, team }))}
              />
            )}
            {activeTab === 'notifications' && (
              <NotificationsTab
                settings={settings.notifications}
                onChange={notifications => setSettings(s => ({ ...s, notifications }))}
              />
            )}
            {activeTab === 'appearance' && (
              <AppearanceSettings
                settings={settings.appearance}
                onChange={appearance => setSettings(s => ({ ...s, appearance }))}
              />
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 flex-shrink-0 bg-gray-50">
            <button
              onClick={() => setSettings(defaultSettings)}
              className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
            >
              Restaurar padrões
            </button>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="h-8 px-4 rounded-lg text-xs font-medium border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={save}
                className={clsx(
                  'h-8 px-4 rounded-lg text-xs font-medium flex items-center gap-1.5 text-white transition-all',
                  saved ? 'bg-green-500' : 'hover:opacity-90'
                )}
                style={{ background: saved ? undefined : '#1A6B3C' }}
              >
                {saved ? <><Check size={13} /> Salvo!</> : 'Salvar alterações'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Re-export to avoid import confusion
function AppearanceSettings(props: Parameters<typeof AppearanceTab>[0]) {
  return <AppearanceTab {...props} />
}
