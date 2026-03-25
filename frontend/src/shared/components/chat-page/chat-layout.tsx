'use client'

import { ReactNode } from 'react'

type ChatLayoutProps = {
  sidebar: ReactNode // Esquerda (Lista)
  children: ReactNode // Central (Chat Ativo)
  details?: ReactNode // Detalhes do Serviço
}

export function ChatLayout({ sidebar, children, details }: ChatLayoutProps) {
  return (
    <div className="flex h-[calc(100vh-65px)] bg-slate-50 overflow-hidden w-full">
      <aside className="w-[30%] min-w-[300px] border-r bg-white h-full hidden md:block">
        {sidebar}
      </aside>

      <main className="flex-1 min-w-[400px] h-full relative bg-white">
        {children}
      </main>

      {details && (
        <section className="w-[25%] min-w-[280px] border-l bg-white h-full hidden xl:block">
          {details}
        </section>
      )}
    </div>
  )
}
