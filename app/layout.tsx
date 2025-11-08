import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Indian Multibagger Stock Predictor',
  description: 'AI-powered analysis to identify potential multibagger Indian stocks',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
