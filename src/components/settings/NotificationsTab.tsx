'use client'
import { Mail, Monitor, Bell } from 'lucide-react'
import { NotificationSettings } from '@/types'
import clsx from 'clsx'

interface NotificationsTabProps {
  settings: NotificationSettings
  onChange: (s: NotificationSettings) => void
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={clsx('w-9 h-5 rounded-full transition-colors relative flex-shrink-0', checked ? 'bg-green-600' : 'bg-gray-200')}
    >
      <div className={clsx('absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all', checked ? 'left-4' : 'left-0.5')} />
    </button>
  )
}

function NotifRow({ label, description, checked, onChange }: { label: string; description?: string; checked: boolean; onChange: () => void }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
      <div>
        <p className="text-xs font-medium text-gray-800">{label}</p>
        {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  )
}

function Section({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 bg-gray-50 px-4 py-2.5 border-b border-gray-200">
        <Icon size={14} className="text-gray-500" />
        <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">{title}</p>
      </div>
      <div className="px-4">{children}</div>
    </div>
  )
}

const set = <K extends keyof NotificationSettings>(
  s: NotificationSettings,
  key: K,
  val: NotificationSettings[K]
) => ({ ...s, [key]: val })

export default function NotificationsTab({ settings, onChange }: NotificationsTabProps) {
  return (
    <div className="flex flex-col gap-4">
      <Section icon={Mail} title="E-mail">
        <NotifRow
          label="Novo negócio criado"
          description="Receba um e-mail quando um negócio for adicionado ao pipeline"
          checked={settings.emailNewDeal}
          onChange={() => onChange(set(settings, 'emailNewDeal', !settings.emailNewDeal))}
        />
        <NotifRow
          label="Negócio ganho"
          description="Celebre cada fechamento com um e-mail de confirmação"
          checked={settings.emailDealWon}
          onChange={() => onChange(set(settings, 'emailDealWon', !settings.emailDealWon))}
        />
        <NotifRow
          label="Negócio perdido"
          checked={settings.emailDealLost}
          onChange={() => onChange(set(settings, 'emailDealLost', !settings.emailDealLost))}
        />
        <NotifRow
          label="Negócios atrasados"
          description="Alerta diário sobre atividades que passaram do prazo"
          checked={settings.emailOverdue}
          onChange={() => onChange(set(settings, 'emailOverdue', !settings.emailOverdue))}
        />
        <NotifRow
          label="Relatório semanal"
          description="Resumo da sua performance enviado toda segunda-feira"
          checked={settings.emailWeeklyReport}
          onChange={() => onChange(set(settings, 'emailWeeklyReport', !settings.emailWeeklyReport))}
        />
      </Section>

      <Section icon={Monitor} title="Notificações do navegador">
        <NotifRow
          label="Novo negócio"
          checked={settings.browserNewDeal}
          onChange={() => onChange(set(settings, 'browserNewDeal', !settings.browserNewDeal))}
        />
        <NotifRow
          label="Atividades atrasadas"
          checked={settings.browserOverdue}
          onChange={() => onChange(set(settings, 'browserOverdue', !settings.browserOverdue))}
        />
        <NotifRow
          label="Menções e comentários"
          checked={settings.browserMentions}
          onChange={() => onChange(set(settings, 'browserMentions', !settings.browserMentions))}
        />
      </Section>

      <Section icon={Bell} title="Lembretes de atividade">
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-xs font-medium text-gray-800">Antecipar lembrete</p>
            <p className="text-xs text-gray-400 mt-0.5">Quanto antes do prazo notificar</p>
          </div>
          <select
            value={settings.reminderMinutes}
            onChange={e => onChange(set(settings, 'reminderMinutes', Number(e.target.value)))}
            className="h-8 border border-gray-200 rounded-lg px-3 text-xs bg-white outline-none focus:border-gray-400 transition-colors"
          >
            <option value={5}>5 minutos antes</option>
            <option value={15}>15 minutos antes</option>
            <option value={30}>30 minutos antes</option>
            <option value={60}>1 hora antes</option>
            <option value={1440}>1 dia antes</option>
          </select>
        </div>
      </Section>
    </div>
  )
}
