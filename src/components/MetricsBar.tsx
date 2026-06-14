import { Deal } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface MetricsBarProps {
  deals: Deal[]
}

export default function MetricsBar({ deals }: MetricsBarProps) {
  const total = deals.reduce((s, d) => s + d.value, 0)
  const active = deals.length
  const closed = deals.filter(d => d.stage === 'fechamento').length
  const rate = active > 0 ? Math.round((closed / active) * 100) : 0

  return (
    <div className="flex gap-2.5 px-4 py-2.5 bg-white border-b border-gray-200 flex-shrink-0">
      <div className="bg-gray-50 rounded-lg px-3.5 py-2 flex-1">
        <p className="text-xs text-gray-500 mb-0.5">Negócios ativos</p>
        <p className="text-lg font-medium text-gray-900">{active}</p>
        <p className="text-xs mt-0.5" style={{ color: '#1A6B3C' }}>↑ 3 este mês</p>
      </div>
      <div className="bg-gray-50 rounded-lg px-3.5 py-2 flex-1">
        <p className="text-xs text-gray-500 mb-0.5">Valor total</p>
        <p className="text-lg font-medium text-gray-900">{formatCurrency(total)}</p>
        <p className="text-xs mt-0.5" style={{ color: '#1A6B3C' }}>↑ 18%</p>
      </div>
      <div className="bg-gray-50 rounded-lg px-3.5 py-2 flex-1">
        <p className="text-xs text-gray-500 mb-0.5">Taxa de conversão</p>
        <p className="text-lg font-medium text-gray-900">{rate}%</p>
        <p className="text-xs mt-0.5" style={{ color: '#1A6B3C' }}>↑ 5% vs mês anterior</p>
      </div>
      <div className="bg-gray-50 rounded-lg px-3.5 py-2 flex-1">
        <p className="text-xs text-gray-500 mb-0.5">Ciclo médio</p>
        <p className="text-lg font-medium text-gray-900">18 dias</p>
        <p className="text-xs mt-0.5" style={{ color: '#1A6B3C' }}>↓ 2 dias</p>
      </div>
    </div>
  )
}
