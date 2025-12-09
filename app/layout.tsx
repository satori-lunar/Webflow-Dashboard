import type { Metadata } from 'next'
import './globals.css'
import MemberstackProvider from '@/components/MemberstackProvider'

export const metadata: Metadata = {
  title: 'Health Tracking Dashboard',
  description: 'Track your health journey with weight tracking, nutrition, habits, and more',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <MemberstackProvider>
          {children}
        </MemberstackProvider>
      </body>
    </html>
  )
}
