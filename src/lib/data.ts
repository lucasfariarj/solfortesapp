import { Deal, Contact, Activity } from '@/types'

export const STAGE_CONFIG = {
  prospeccao:   { label: 'Prospecção',  color: '#9FE1CB' },
  qualificacao: { label: 'Qualificação', color: '#B5D4F4' },
  proposta:     { label: 'Proposta',    color: '#FAC775' },
  negociacao:   { label: 'Negociação',  color: '#F4C0D1' },
  fechamento:   { label: 'Fechamento',  color: '#1A6B3C' },
} as const

export const STAGE_ORDER: (keyof typeof STAGE_CONFIG)[] = [
  'prospeccao', 'qualificacao', 'proposta', 'negociacao', 'fechamento'
]

export const initialDeals: Deal[] = [
  { id: '1', title: 'Implementação ERP', company: 'Techsol Ltda', value: 24000, stage: 'prospeccao', owner: 'Rafael Mendes', ownerInitials: 'RM', ownerColor: 'teal', tags: ['Software'], dueDate: 'Hoje, 14h' },
  { id: '2', title: 'Consultoria Anual', company: 'Grupo Alfa', value: 18000, stage: 'prospeccao', owner: 'Julia Prado', ownerInitials: 'JP', ownerColor: 'purple', tags: ['Serviço'], dueDate: 'Atrasado 2 dias', overdue: true },
  { id: '3', title: 'Licenças Cloud', company: 'StartupX', value: 8500, stage: 'prospeccao', owner: 'Ana Lima', ownerInitials: 'AL', ownerColor: 'coral', tags: [], dueDate: 'Amanhã' },
  { id: '4', title: 'Plataforma BI', company: 'Dados SA', value: 42000, stage: 'qualificacao', owner: 'Carlos Silva', ownerInitials: 'CS', ownerColor: 'blue', tags: ['Analytics'], dueDate: 'Sex, 10h' },
  { id: '5', title: 'Migração de Dados', company: 'Banco Verde', value: 30000, stage: 'qualificacao', owner: 'Fernando Oliveira', ownerInitials: 'FO', ownerColor: 'green', tags: [], dueDate: 'Seg, 09h' },
  { id: '6', title: 'Infraestrutura Cloud', company: 'Megacorp', value: 65000, stage: 'proposta', owner: 'Mariana Neves', ownerInitials: 'MN', ownerColor: 'amber', tags: ['Cloud', 'Urgente'], dueDate: 'Hoje, 16h' },
  { id: '7', title: 'Suporte Enterprise', company: 'LogTech', value: 24000, stage: 'proposta', owner: 'Pedro Torres', ownerInitials: 'PT', ownerColor: 'red', tags: [], dueDate: 'Qua, 11h' },
  { id: '8', title: 'Expansão de Licenças', company: 'Inova RH', value: 36000, stage: 'negociacao', owner: 'Lucas Barros', ownerInitials: 'LB', ownerColor: 'pink', tags: [], dueDate: 'Sex, 14h' },
  { id: '9', title: 'CRM Customizado', company: 'VendaFast', value: 19000, stage: 'negociacao', owner: 'Gabriela Santos', ownerInitials: 'GS', ownerColor: 'blue', tags: [], dueDate: 'Atrasado 1 dia', overdue: true },
  { id: '10', title: 'Projeto Completo 360°', company: 'Nacional Corp', value: 48000, stage: 'fechamento', owner: 'Vitor Costa', ownerInitials: 'VC', ownerColor: 'teal', tags: ['🔥 Quente'], dueDate: 'Hoje, 17h30' },
]

export const initialContacts: Contact[] = [
  { id: '1', name: 'Rafael Mendes', initials: 'RM', color: 'teal', company: 'Techsol Ltda', email: 'r.mendes@techsol.com', deals: 2, status: 'Cliente' },
  { id: '2', name: 'Julia Prado', initials: 'JP', color: 'purple', company: 'Grupo Alfa', email: 'julia@grupoalfa.com.br', deals: 1, status: 'Prospect' },
  { id: '3', name: 'Carlos Silva', initials: 'CS', color: 'blue', company: 'Dados SA', email: 'carlos@dadossa.com.br', deals: 1, status: 'Cliente' },
  { id: '4', name: 'Ana Lima', initials: 'AL', color: 'coral', company: 'StartupX', email: 'ana@startupx.io', deals: 1, status: 'Lead' },
  { id: '5', name: 'Fernando Oliveira', initials: 'FO', color: 'green', company: 'Banco Verde', email: 'f.oliveira@bancoverde.com', deals: 1, status: 'Prospect' },
  { id: '6', name: 'Mariana Neves', initials: 'MN', color: 'amber', company: 'Megacorp', email: 'mariana@megacorp.com.br', deals: 1, status: 'Cliente' },
  { id: '7', name: 'Lucas Barros', initials: 'LB', color: 'pink', company: 'Inova RH', email: 'lucas@inovarh.com.br', deals: 1, status: 'Prospect' },
]

export const initialActivities: Activity[] = [
  { id: '1', type: 'call', title: 'Ligação com Rafael Mendes — Techsol Ltda', subtitle: 'Negócio: Implementação ERP · Duração: 25 min', time: 'Hoje, 14h' },
  { id: '2', type: 'email', title: 'E-mail enviado — Proposta Infraestrutura Cloud', subtitle: 'Para: Mariana Neves · Megacorp', time: 'Hoje, 11h30' },
  { id: '3', type: 'meeting', title: 'Reunião agendada — Plataforma BI', subtitle: 'Com: Carlos Silva · Dados SA · Google Meet', time: 'Sex, 10h' },
  { id: '4', type: 'note', title: 'Proposta enviada — Consultoria Anual', subtitle: 'Para: Julia Prado · Grupo Alfa · R$ 18.000', time: 'Ontem, 16h' },
  { id: '5', type: 'deal_update', title: 'Negócio avançado para Negociação — VendaFast', subtitle: 'CRM Customizado · R$ 19.000', time: 'Ontem, 09h' },
  { id: '6', type: 'contact_add', title: 'Novo contato adicionado — Lucas Barros', subtitle: 'Inova RH · Expansão de Licenças', time: 'Seg, 14h' },
]
