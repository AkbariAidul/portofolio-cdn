// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers' // Import providers

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nama Kamu | Software Developer',
  description: 'Portofolio Profesional',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers> {/* Gunakan di sini */}
      </body>
    </html>
  )
}