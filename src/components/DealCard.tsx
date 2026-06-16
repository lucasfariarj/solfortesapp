import { Building2, Clock, AlertCircle } from 'lucide-react'
import { Deal } from '@/types'
import { ownerColors, formatCurrency } from '@/lib/utils'
import clsx from 'clsx'

interface DealCardProps {
  deal: Deal
  onClick?: () => void
}

export default function DealCard({ deal, onClick }: DealCardProps) {
  const colors = ownerColors[deal.ownerColor] ?? ownerColors.blue

  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-white border border-gray-200 rounded-lg p-2.5 transition-colors',
        onClick ? 'cursor-pointer hover:border-gray-400 hover:shadow-sm' : ''
      )}
    >
      <p className="text-xs font-medium text-gray-900 mb-1 leading-snug">{deal.title}</p>
      <p className="text-xs text-gray-500 mb-1.5 flex items-center gap-1">
        <Building2 size={11} /> {deal.company}
      </p>

      {deal.tags.length > 0 && (
        <div className="flex gap-1 flex-wrap mb-1.5">
          {deal.tags.map(tag => (
            <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-teal-50 text-teal-800">{tag}</span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-gray-900">{formatCurrency(deal.value)}</span>
        <div className={clsx('w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold', colors.bg, colors.text)}>
          {deal.ownerInitials}
        </div>
      </div>

      <p className={clsx('text-xs mt-1 flex items-center gap-1', deal.overdue ? 'text-red-600' : 'text-gray-400')}>
        {deal.overdue ? <AlertCircle size={11} /> : <Clock size={11} />}
        {deal.dueDate}
      </p>
    </div>
  )
}
