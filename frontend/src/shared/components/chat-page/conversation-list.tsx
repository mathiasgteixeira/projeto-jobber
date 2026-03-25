'use client'

import { Search } from 'lucide-react'
import { Input } from '@/shared/components/ui/input'
import { CardConversation } from './card-conversation'
import { ChatType } from '.'
import { useState } from 'react'

type ConversationListProps = {
  selectedId?: string | null
  onSelectChat: (id: string) => void
  chats: ChatType[]
}

export function ConversationList({
  selectedId,
  onSelectChat,
  chats
}: ConversationListProps) {
  const [searchTerm, setSearchTerm] = useState('')

  //  filtra por nome do usuário ou título do serviço
  const filteredChats = chats.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chat.service.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-4 border-b border-gray-100">
        <h1 className="text-xl font-bold mb-4 text-slate-800">Mensagens</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Buscar conversas..."
            className="pl-9 bg-gray-50 border-none focus-visible:ring-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredChats && filteredChats.length > 0 ? (
          filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className="cursor-pointer transition-colors hover:bg-slate-50"
            >
              <CardConversation
                id={chat.id}
                name={chat.name}
                avatarUrl={chat.avatarUrl}
                lastMsg={chat.lastMsg || 'Inicie a conversa'}
                time={chat.time || ''}
                unreadCount={chat.unread || 0}
                service={chat.service}
                isActive={selectedId === chat.id}
              />
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-sm text-slate-500">
            {searchTerm
              ? 'Nenhuma conversa corresponde à sua busca.'
              : 'Nenhuma conversa encontrada.'}
          </div>
        )}
      </div>
    </div>
  )
}
