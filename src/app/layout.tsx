import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CRM App',
  description: 'CRM estilo Pipedrive',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="h-screen overflow-hidden">{children}</body>
    </html>
  )
}
