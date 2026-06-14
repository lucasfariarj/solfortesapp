import { Phone, Mail, CalendarCheck, FileText, TrendingUp, UserPlus } from 'lucide-react'
import { Activity } from '@/types'

const activityConfig = {
  call:         { icon: Phone,         bg: 'bg-teal-50',   color: 'text-teal-700' },
  email:        { icon: Mail,          bg: 'bg-blue-50',   color: 'text-blue-700' },
  meeting:      { icon: CalendarCheck, bg: 'bg-amber-50',  color: 'text-amber-700' },
  note:         { icon: FileText,      bg: 'bg-purple-50', color: 'text-purple-700' },
  deal_update:  { icon: TrendingUp,    bg: 'bg-teal-50',   color: 'text-teal-700' },
  contact_add:  { icon: UserPlus,      bg: 'bg-pink-50',   color: 'text-pink-700' },
}

interface ActivitiesViewProps {
  activities: Activity[]
}

export default function ActivitiesView({ activities }: ActivitiesViewProps) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-3">
      {activities.map(activity => {
        const cfg = activityConfig[activity.type]
        const Icon = cfg.icon
        return (
          <div key={activity.id} className="flex gap-2.5 py-2.5 border-b border-gray-100 last:border-0">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
              <Icon size={16} className={cfg.color} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 leading-snug">{activity.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">{activity.subtitle}</p>
            </div>
            <span className="text-xs text-gray-400 flex-shrink-0">{activity.time}</span>
          </div>
        )
      })}
    </div>
  )
}
