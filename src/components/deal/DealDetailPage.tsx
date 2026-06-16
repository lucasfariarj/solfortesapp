'use client'
import { useState } from 'react'
import { DealDetail, DealStage, DealActivity, DealProposal, DealClient } from '@/types'
import DealHeader from './DealHeader'
import ClientCard from './ClientCard'
import ActivitiesCard from './ActivitiesCard'
import ProposalCard from './ProposalCard'
import clsx from 'clsx'

interface DealDetailPageProps {
  deal: DealDetail
  onBack: () => void
}

export default function DealDetailPage({ deal: initialDeal, onBack }: DealDetailPageProps) {
  const [deal, setDeal] = useState(initialDeal)
  const [outcome, setOutcome] = useState<'won' | 'lost' | null>(null)

  function update<K extends keyof DealDetail>(key: K, val: DealDetail[K]) {
    setDeal(d => ({ ...d, [key]: val }))
  }

  function handleWin() {
    setOutcome('won')
    setTimeout(() => setOutcome(null), 3000)
    update('stage', 'fechamento')
  }

  function handleLose() {
    setOutcome('lost')
    setTimeout(() => { setOutcome(null); onBack() }, 2000)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden bg-gray-50 relative">

      {/* Toast */}
      {outcome && (
        <div className={clsx(
          'absolute top-4 right-4 z-50 px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-lg transition-all',
          outcome === 'won' ? 'bg-green-600' : 'bg-red-500'
        )}>
          {outcome === 'won' ? '🎉 Negócio ganho!' : '❌ Negócio perdido'}
        </div>
      )}

      <DealHeader
        deal={deal}
        onBack={onBack}
        onWin={handleWin}
        onLose={handleLose}
        onStageChange={(s: DealStage) => update('stage', s)}
      />

      {/* Two-column body */}
      <div className="flex flex-1 gap-4 p-5 overflow-y-auto">
        {/* Left column */}
        <div className="flex flex-col gap-4 flex-shrink-0" style={{ width: 300 }}>
          <ClientCard
            client={deal.client}
            onChange={(c: DealClient) => update('client', c)}
          />
          <ProposalCard
            proposal={deal.proposal}
            onChange={(p: DealProposal) => update('proposal', p)}
          />
        </div>

        {/* Right column */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          <ActivitiesCard
            activities={deal.activities}
            onChange={(acts: DealActivity[]) => update('activities', acts)}
          />
        </div>
      </div>
    </div>
  )
}
