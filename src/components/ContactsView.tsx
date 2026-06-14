import { Contact } from '@/types'
import { ownerColors, statusColors } from '@/lib/utils'
import clsx from 'clsx'

interface ContactsViewProps {
  contacts: Contact[]
}

export default function ContactsView({ contacts }: ContactsViewProps) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-3">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr>
            {['Nome', 'Empresa', 'E-mail', 'Negócios', 'Status'].map(h => (
              <th key={h} className="text-left px-2.5 py-1.5 font-medium text-gray-500 border-b border-gray-200">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {contacts.map(contact => {
            const c = ownerColors[contact.color] ?? ownerColors.blue
            return (
              <tr key={contact.id} className="hover:bg-gray-50 cursor-pointer">
                <td className="px-2.5 py-2 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className={clsx('w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0', c.bg, c.text)}>
                      {contact.initials}
                    </div>
                    <span className="font-medium text-gray-900">{contact.name}</span>
                  </div>
                </td>
                <td className="px-2.5 py-2 border-b border-gray-100 text-gray-600">{contact.company}</td>
                <td className="px-2.5 py-2 border-b border-gray-100 text-blue-600">{contact.email}</td>
                <td className="px-2.5 py-2 border-b border-gray-100 text-gray-600">{contact.deals} ativo{contact.deals > 1 ? 's' : ''}</td>
                <td className="px-2.5 py-2 border-b border-gray-100">
                  <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', statusColors[contact.status])}>
                    {contact.status}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
