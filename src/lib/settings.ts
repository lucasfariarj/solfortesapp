import { AppSettings, PipelineStage } from '@/types'

export const defaultSettings: AppSettings = {
  profile: {
    name: 'Lucas Silva',
    email: 'lucas@empresa.com.br',
    role: 'Gerente de Vendas',
    avatarInitials: 'LS',
    avatarColor: '#1A6B3C',
    phone: '+55 21 99999-0000',
    timezone: 'America/Sao_Paulo',
    language: 'pt-BR',
  },
  stages: [
    { id: 'prospeccao',   label: 'Prospecção',   color: '#9FE1CB', probability: 10,  order: 0 },
    { id: 'qualificacao', label: 'Qualificação', color: '#B5D4F4', probability: 25,  order: 1 },
    { id: 'proposta',     label: 'Proposta',     color: '#FAC775', probability: 50,  order: 2 },
    { id: 'negociacao',   label: 'Negociação',   color: '#F4C0D1', probability: 75,  order: 3 },
    { id: 'fechamento',   label: 'Fechamento',   color: '#86EFAC', probability: 90,  order: 4 },
  ],
  team: [
    { id: '1', name: 'Lucas Silva',       email: 'lucas@empresa.com.br',    role: 'admin',       initials: 'LS', color: 'teal',   active: true },
    { id: '2', name: 'Rafael Mendes',     email: 'r.mendes@empresa.com.br', role: 'vendedor',    initials: 'RM', color: 'teal',   active: true },
    { id: '3', name: 'Julia Prado',       email: 'julia@empresa.com.br',    role: 'vendedor',    initials: 'JP', color: 'purple', active: true },
    { id: '4', name: 'Carlos Silva',      email: 'carlos@empresa.com.br',   role: 'vendedor',    initials: 'CS', color: 'blue',   active: true },
    { id: '5', name: 'Ana Lima',          email: 'ana@empresa.com.br',      role: 'visualizador',initials: 'AL', color: 'coral',  active: false },
  ],
  notifications: {
    emailNewDeal: true,
    emailDealWon: true,
    emailDealLost: false,
    emailOverdue: true,
    emailWeeklyReport: true,
    browserNewDeal: false,
    browserOverdue: true,
    browserMentions: true,
    reminderMinutes: 30,
  },
  appearance: {
    density: 'normal',
    currency: 'BRL',
    dateFormat: 'DD/MM/YYYY',
    language: 'pt-BR',
  },
}

export const STAGE_COLORS = [
  '#9FE1CB', '#B5D4F4', '#FAC775', '#F4C0D1', '#86EFAC',
  '#FCA5A5', '#C4B5FD', '#FCD34D', '#6EE7B7', '#93C5FD',
  '#F9A8D4', '#A5B4FC', '#34D399', '#FB923C', '#60A5FA',
]
