'use client'
import { AppearanceSettings } from '@/types'
import clsx from 'clsx'

interface AppearanceTabProps {
  settings: AppearanceSettings
  onChange: (s: AppearanceSettings) => void
}

function OptionCard({ label, description, selected, onClick, children }: {
  label: string; description?: string; selected: boolean; onClick: () => void; children?: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'flex-1 text-left border rounded-xl px-4 py-3 transition-all',
        selected ? 'border-green-600 bg-green-50 ring-1 ring-green-300' : 'border-gray-200 bg-white hover:border-gray-400'
      )}
    >
      {children}
      <p className={clsx('text-xs font-medium mt-1', selected ? 'text-green-800' : 'text-gray-700')}>{label}</p>
      {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
    </button>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">{title}</p>
      {children}
    </div>
  )
}

const inputCls = "h-8 border border-gray-200 rounded-lg px-3 text-xs text-gray-900 outline-none focus:border-gray-400 bg-gray-50 focus:bg-white transition-colors"

export default function AppearanceTab({ settings, onChange }: AppearanceTabProps) {
  const set = <K extends keyof AppearanceSettings>(key: K, val: AppearanceSettings[K]) =>
    onChange({ ...settings, [key]: val })

  return (
    <div className="flex flex-col gap-6">

      {/* Densidade */}
      <Section title="Densidade">
        <div className="flex gap-2">
          {([
            { id: 'compact',  label: 'Compacto',  description: 'Mais itens na tela' },
            { id: 'normal',   label: 'Normal',     description: 'Padrão recomendado' },
            { id: 'relaxed',  label: 'Espaçado',   description: 'Mais respiração' },
          ] as const).map(({ id, label, description }) => (
            <OptionCard
              key={id}
              label={label}
              description={description}
              selected={settings.density === id}
              onClick={() => set('density', id)}
            >
              <div className="flex flex-col gap-px">
                {Array.from({ length: id === 'compact' ? 4 : id === 'normal' ? 3 : 2 }).map((_, i) => (
                  <div key={i} className={clsx(
                    'rounded bg-gray-200',
                    id === 'compact' ? 'h-1' : id === 'normal' ? 'h-1.5' : 'h-2',
                    i === 0 ? 'w-full' : i === 1 ? 'w-3/4' : 'w-1/2'
                  )} />
                ))}
              </div>
            </OptionCard>
          ))}
        </div>
      </Section>

      <hr className="border-gray-100" />

      {/* Moeda e formato */}
      <Section title="Regionalização">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Moeda</label>
            <select
              className={inputCls + ' w-full'}
              value={settings.currency}
              onChange={e => set('currency', e.target.value)}
            >
              <option value="BRL">R$ — Real Brasileiro</option>
              <option value="USD">$ — Dólar Americano</option>
              <option value="EUR">€ — Euro</option>
              <option value="GBP">£ — Libra Esterlina</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Formato de data</label>
            <select
              className={inputCls + ' w-full'}
              value={settings.dateFormat}
              onChange={e => set('dateFormat', e.target.value)}
            >
              <option value="DD/MM/YYYY">DD/MM/AAAA</option>
              <option value="MM/DD/YYYY">MM/DD/AAAA</option>
              <option value="YYYY-MM-DD">AAAA-MM-DD</option>
              <option value="D MMM YYYY">D MMM AAAA</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Idioma da interface</label>
            <select
              className={inputCls + ' w-full'}
              value={settings.language}
              onChange={e => set('language', e.target.value)}
            >
              <option value="pt-BR">Português (Brasil)</option>
              <option value="en-US">English (US)</option>
              <option value="es">Español</option>
            </select>
          </div>
        </div>
      </Section>

      <hr className="border-gray-100" />

      {/* Zona de perigo */}
      <Section title="Zona de perigo">
        <div className="border border-red-200 rounded-xl bg-red-50 p-4 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-red-800">Exportar todos os dados</p>
              <p className="text-xs text-red-400 mt-0.5">Baixa um arquivo JSON com todos os negócios, contatos e atividades.</p>
            </div>
            <button className="flex-shrink-0 h-7 px-3 rounded-lg text-xs font-medium border border-red-300 text-red-700 bg-white hover:bg-red-50 transition-colors">
              Exportar
            </button>
          </div>
          <div className="h-px bg-red-200" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-red-800">Excluir conta</p>
              <p className="text-xs text-red-400 mt-0.5">Remove permanentemente todos os dados. Esta ação é irreversível.</p>
            </div>
            <button className="flex-shrink-0 h-7 px-3 rounded-lg text-xs font-medium bg-red-600 text-white hover:bg-red-700 transition-colors">
              Excluir
            </button>
          </div>
        </div>
      </Section>

    </div>
  )
}
