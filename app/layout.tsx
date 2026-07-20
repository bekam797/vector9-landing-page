import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VECTOR/9 | Orbital Traffic Intelligence',
  description: 'Decision-grade orbital awareness for satellite operators. Detect risk, coordinate maneuvers, and keep the mission moving.',
  icons: {
    icon: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-black">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
