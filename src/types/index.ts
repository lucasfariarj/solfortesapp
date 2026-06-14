export type DealStage = 'prospeccao' | 'qualificacao' | 'proposta' | 'negociacao' | 'fechamento'

export interface Deal {
  id: string
  title: string
  company: string
  value: number
  stage: DealStage
  owner: string
  ownerInitials: string
  ownerColor: string
  tags: string[]
  dueDate: string
  overdue?: boolean
}

export interface Contact {
  id: string
  name: string
  initials: string
  color: string
  company: string
  email: string
  deals: number
  status: 'Cliente' | 'Prospect' | 'Lead'
}

export interface Activity {
  id: string
  type: 'call' | 'email' | 'meeting' | 'note' | 'deal_update' | 'contact_add'
  title: string
  subtitle: string
  time: string
}

export type ViewType = 'pipeline' | 'contacts' | 'activities'

export interface Filters {
  stages: DealStage[]
  owners: string[]
  tags: string[]
  overdueOnly: boolean
  minValue: number
  maxValue: number
  search: string
}

// ─── Settings ────────────────────────────────────────────────────────────────

export interface UserProfile {
  name: string
  email: string
  role: string
  avatarInitials: string
  avatarColor: string
  phone: string
  timezone: string
  language: string
}

export interface PipelineStage {
  id: string
  label: string
  color: string
  probability: number
  order: number
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: 'admin' | 'vendedor' | 'visualizador'
  initials: string
  color: string
  active: boolean
}

export interface NotificationSettings {
  emailNewDeal: boolean
  emailDealWon: boolean
  emailDealLost: boolean
  emailOverdue: boolean
  emailWeeklyReport: boolean
  browserNewDeal: boolean
  browserOverdue: boolean
  browserMentions: boolean
  reminderMinutes: number
}

export interface AppearanceSettings {
  density: 'compact' | 'normal' | 'relaxed'
  currency: string
  dateFormat: string
  language: string
}

export interface AppSettings {
  profile: UserProfile
  stages: PipelineStage[]
  team: TeamMember[]
  notifications: NotificationSettings
  appearance: AppearanceSettings
}
