'use client'
import { Kanban, Users, Calendar, BarChart2, Settings } from 'lucide-react'
import { ViewType } from '@/types'
import clsx from 'clsx'

interface SidebarProps {
  view: ViewType
  onViewChange: (v: ViewType) => void
  onSettingsOpen: () => void
}

const navItems = [
  { id: 'pipeline'   as ViewType, icon: Kanban,   label: 'Pipeline' },
  { id: 'contacts'   as ViewType, icon: Users,    label: 'Contatos' },
  { id: 'activities' as ViewType, icon: Calendar, label: 'Atividades' },
]

export default function Sidebar({ view, onViewChange, onSettingsOpen }: SidebarProps) {
  return (
    <aside
      className="flex flex-col items-center py-3 gap-1 bg-white border-r border-gray-200 flex-shrink-0"
      style={{ width: 52 }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
        style={{ background: '#1A6B3C' }}
      >
        <span className="text-white font-bold text-sm">C</span>
      </div>

      {navItems.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          title={label}
          onClick={() => onViewChange(id)}
          className={clsx(
            'w-9 h-9 rounded-lg flex items-center justify-center transition-colors',
            view === id
              ? 'bg-gray-100 text-gray-900'
              : 'text-gray-400 hover:bg-gray-100 hover:text-gray-700'
          )}
        >
          <Icon size={18} />
        </button>
      ))}

      <div className="w-7 h-px bg-gray-200 my-1" />

      <button
        title="Relatórios"
        className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
      >
        <BarChart2 size={18} />
      </button>

      <button
        title="Configurações"
        onClick={onSettingsOpen}
        className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors mt-auto"
      >
        <Settings size={18} />
      </button>
    </aside>
  )
}
