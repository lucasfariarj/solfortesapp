export const ownerColors: Record<string, { bg: string; text: string }> = {
  teal:   { bg: 'bg-teal-100',   text: 'text-teal-800' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-800' },
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-800' },
  coral:  { bg: 'bg-orange-100', text: 'text-orange-800' },
  green:  { bg: 'bg-green-100',  text: 'text-green-800' },
  amber:  { bg: 'bg-amber-100',  text: 'text-amber-800' },
  red:    { bg: 'bg-red-100',    text: 'text-red-800' },
  pink:   { bg: 'bg-pink-100',   text: 'text-pink-800' },
}

export const statusColors: Record<string, string> = {
  Cliente:  'bg-teal-100 text-teal-800',
  Prospect: 'bg-amber-100 text-amber-800',
  Lead:     'bg-pink-100 text-pink-800',
}

export function formatCurrency(value: number): string {
  if (value >= 1000) return `R$ ${(value / 1000).toFixed(0)}k`
  return `R$ ${value.toLocaleString('pt-BR')}`
}
