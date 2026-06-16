'use client'
import { ArrowLeft, ChevronRight, MoreHorizontal, Tag } from 'lucide-react'
import { DealDetail, DealStage } from '@/types'
import { STAGE_CONFIG, STAGE_ORDER } from '@/lib/data'
import { ownerColors } from '@/lib/utils'
import clsx from 'clsx'

interface DealHeaderProps {
  deal: DealDetail
  onBack: () => void
  onWin: () => void
  onLose: () => void
  onStageChange: (s: DealStage) => void
}

export default function DealHeader({ deal, onBack, onWin, onLose, onStageChange }: DealHeaderProps) {
  const currentIdx = STAGE_ORDER.indexOf(deal.stage)
  const ownerC = ownerColors[deal.ownerColor] ?? ownerColors.blue

  return (
    <div className="bg-white border-b border-gray-200 flex-shrink-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 px-6 pt-3 pb-2 text-xs text-gray-400">
        <button onClick={onBack} className="flex items-center gap-1 hover:text-gray-700 transition-colors">
          <ArrowLeft size={12} /> Negócios
        </button>
        <ChevronRight size={11} />
        <span className="text-gray-500">#{deal.id}</span>
      </div>

      {/* Title row */}
      <div className="flex items-center gap-3 px-6 pb-3">
        <h1 className="text-lg font-semibold text-gray-900 flex-1">{deal.title}</h1>
        <button className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100">
          <MoreHorizontal size={16} />
        </button>
        <button className="flex items-center gap-1.5 h-7 px-3 rounded-lg border border-gray-200 text-xs text-gray-500 hover:bg-gray-50 transition-colors">
          <Tag size={12} /> Etiqueta
        </button>
      </div>

      {/* Pipeline tabs */}
      <div className="flex items-center gap-0 px-6 border-b border-gray-100 mb-0">
        {(['Gerenciamento', 'Propostas', 'Documentos'] as const).map((tab, i) => (
          <button
            key={tab}
            className={clsx(
              'px-4 py-2 text-xs font-medium border-b-2 transition-colors',
              i === 0
                ? 'border-teal-600 text-teal-700'
                : 'border-transparent text-gray-400 hover:text-gray-700'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Stage progress + actions */}
      <div className="px-6 py-4 flex items-center gap-6">
        <div className="flex-1">
          <p className="text-xs text-gray-500 mb-2">
            {STAGE_CONFIG[deal.stage].label}
          </p>

          {/* Progress bar with clickable dots */}
          <div className="relative flex items-center">
            {/* Track */}
            <div className="absolute left-0 right-0 h-0.5 bg-gray-200 rounded-full" />
            {/* Filled track */}
            <div
              className="absolute left-0 h-0.5 rounded-full transition-all duration-300"
              style={{
                width: `${(currentIdx / (STAGE_ORDER.length - 1)) * 100}%`,
                background: '#1A6B3C',
              }}
            />
            {/* Stage dots */}
            <div className="relative flex justify-between w-full">
              {STAGE_ORDER.map((stage, idx) => (
                <button
                  key={stage}
                  onClick={() => onStageChange(stage)}
                  title={STAGE_CONFIG[stage].label}
                  className={clsx(
                    'w-4 h-4 rounded-full border-2 transition-all hover:scale-125',
                    idx <= currentIdx
                      ? 'border-teal-600 bg-teal-600'
                      : 'border-gray-300 bg-white hover:border-gray-500'
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Owner */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xs text-gray-400">Responsável</span>
          <div className={clsx('w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold', ownerC.bg, ownerC.text)}>
            {deal.ownerInitials}
          </div>
          <span className="text-xs font-medium text-gray-700">{deal.owner}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={onWin}
            className="h-8 px-4 rounded-lg text-xs font-semibold text-white transition-colors hover:opacity-90"
            style={{ background: '#1A6B3C' }}
          >
            Ganhar
          </button>
          <button
            onClick={onLose}
            className="h-8 px-4 rounded-lg text-xs font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
          >
            Perder
          </button>
        </div>
      </div>
    </div>
  )
}
