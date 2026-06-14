'use client'
import { Plus } from 'lucide-react'
import { Deal } from '@/types'
import { STAGE_CONFIG, STAGE_ORDER } from '@/lib/data'
import { formatCurrency } from '@/lib/utils'
import DealCard from './DealCard'

interface PipelineViewProps {
  deals: Deal[]
}

export default function PipelineView({ deals }: PipelineViewProps) {
  return (
    <div className="flex-1 overflow-x-auto overflow-y-hidden px-4 py-3 flex gap-2.5">
      {STAGE_ORDER.map(stage => {
        const stageDeals = deals.filter(d => d.stage === stage)
        const stageValue = stageDeals.reduce((s, d) => s + d.value, 0)
        const config = STAGE_CONFIG[stage]

        return (
          <div key={stage} className="flex flex-col gap-2 flex-shrink-0" style={{ width: 200 }}>
            <div className="px-1 pb-1.5">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{config.label}</p>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-xs text-gray-400">{stageDeals.length} negócios</span>
                <span className="text-xs font-medium text-gray-800">{formatCurrency(stageValue)}</span>
              </div>
              <div className="h-0.5 rounded mt-1.5 opacity-70" style={{ background: config.color }} />
            </div>

            {stageDeals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))}

            <button className="border border-dashed border-gray-300 rounded-lg py-2 px-3 text-xs text-gray-400 flex items-center justify-center gap-1 hover:bg-gray-50 hover:text-gray-600 transition-colors">
              <Plus size={12} /> Adicionar negócio
            </button>
          </div>
        )
      })}
    </div>
  )
}
