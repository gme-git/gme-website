import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Green Mango Enterprises - Making Your Vehicle Payments Simpler',
  description: 'Seamless payment solutions designed for small and medium businesses',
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
