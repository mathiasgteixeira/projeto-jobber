export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

import { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import '@/styles/globals.css'
import { HeaderWrapper } from '@/shared/components/layout'
import { AuthProvider } from '@/features/auth'
import { Toaster } from 'sonner'
import 'react-credit-cards-2/dist/es/styles-compiled.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'Jobber',
  description:
    'Um projeto onde você pode criar e participar de serviços criados pela nossa comunidade!'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <HeaderWrapper />
          {children}
          <Toaster richColors position="top-center" />
        </AuthProvider>
      </body>
    </html>
  )
}
