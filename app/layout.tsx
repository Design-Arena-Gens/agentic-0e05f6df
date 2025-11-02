import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Solo Learning - Shadow Monarch Study System',
  description: 'Personal learning dashboard for Cornelius',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-monarch-dark text-white">{children}</body>
    </html>
  )
}
