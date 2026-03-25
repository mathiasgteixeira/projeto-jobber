'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { MessageSquare } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/shared/components/ui/dropdown-menu'
import { Button } from '@/shared/components/ui'
import { ChatItem } from './chat-item'
import Link from 'next/link'
import { socket } from '@/shared/lib/socket'
import { useAuthContext } from '@/features/auth'
import type { Service } from '@/features/services/types'
import { StatusType } from '@/features/services/enums'
import { BASE_URL } from '@/shared/lib/api/constants'

type ChatType = {
  id: string
  name: string
  avatarUrl?: string
  lastMsg: string
  time: string
  unread: number
}

type SocketMessage = {
  id: string
  content: string
  serviceId: string
  senderId?: string
  senderName?: string
}

const CHAT_ALLOWED_STATUSES: StatusType[] = [
  StatusType.IN_PROGRESS,
  StatusType.WAITING_APPROVAL
]

function servicesEligibleForChat(
  services: Service[],
  userId: string
): Service[] {
  return services.filter((service) => {
    if (!CHAT_ALLOWED_STATUSES.includes(service.status)) return false
    if (!service.selectedUserId) return false
    return userId === service.creatorId || userId === service.selectedUserId
  })
}

function mapEligibleServicesToChats(
  services: Service[],
  userId: string
): ChatType[] {
  return servicesEligibleForChat(services, userId).map((service) => {
    const isMeCreator = userId === service.creatorId
    const other = isMeCreator ? service.selectedUser : service.creator
    return {
      id: service.id,
      name: other?.name || 'Usuário',
      avatarUrl: other?.avatarUrl ?? undefined,
      lastMsg: 'Toque para conversar',
      time: '',
      unread: 0
    }
  })
}

export function ChatDropdown() {
  const { user } = useAuthContext()
  const [chats, setChats] = useState<ChatType[]>([])
  const activeChatIdRef = useRef<string | null>(null)

  // Função para carregar chats - memorizada para evitar loops
  const loadChats = useCallback(async () => {
    if (!user?.id) return
    try {
      const response = await fetch(`${BASE_URL}/v1/service/user/me`, {
        method: 'GET',
        credentials: 'include'
      })
      const result = await response.json()
      // Dentro da função loadChats no chat-dropdown/index.tsx
      if (result.success && Array.isArray(result.data)) {
        setChats(mapEligibleServicesToChats(result.data, user.id))
      }
    } catch (err) {
      console.error('Erro ao carregar dropdown:', err)
    }
  }, [user])

  // 1. Carregar dados iniciais e ENTRAR nas salas do socket
  useEffect(() => {
    async function loadAndJoin() {
      if (!user?.id) return
      try {
        const response = await fetch(
          `${BASE_URL}/v1/service/user/me`,
          {
            method: 'GET',
            credentials: 'include'
          }
        )
        const result = await response.json()

        if (result.success && Array.isArray(result.data)) {
          const eligible = servicesEligibleForChat(result.data, user.id)
          setChats(mapEligibleServicesToChats(result.data, user.id))

          if (!socket.connected) socket.connect()

          eligible.forEach((service) => {
            socket.emit('join_chat', { serviceId: service.id, userId: user.id })
          })
        }
      } catch (err) {
        console.error('Erro ao carregar dropdown:', err)
      }
    }

    loadAndJoin()

    const handleChatActive = (e: Event) => {
      const detail = (e as CustomEvent<{ id: string }>).detail
      activeChatIdRef.current = detail.id
      setChats((prev) =>
        prev.map((c) => (c.id === detail.id ? { ...c, unread: 0 } : c))
      )
    }

    window.addEventListener('chat-active', handleChatActive)
    return () => window.removeEventListener('chat-active', handleChatActive)
  }, [user])

  // 2. Gerenciar Socket para Notificações em tempo real (Home e Chat)
  useEffect(() => {
    if (!user?.id) return
    if (!socket.connected) socket.connect()

    const handleNewMessage = (newMessage: SocketMessage) => {
      setChats((prevChats) => {
        const chatExists = prevChats.some((c) => c.id === newMessage.serviceId)

        if (chatExists) {
          return prevChats.map((chat) => {
            if (chat.id === newMessage.serviceId) {
              // Se o chat NÃO for o que está aberto na tela, aumenta o contador
              const isNotOpen = chat.id !== activeChatIdRef.current
              return {
                ...chat,
                lastMsg: newMessage.content,
                unread: isNotOpen ? chat.unread + 1 : 0
              }
            }
            return chat
          })
        } else {
          // Se o chat não está na lista (conversa nova), recarrega a lista inteira
          loadChats()
          return prevChats
        }
      })
    }

    socket.on('receive_message', handleNewMessage)
    return () => {
      socket.off('receive_message', handleNewMessage)
    }
  }, [user, loadChats])

  const totalUnread = chats.reduce((acc, chat) => acc + chat.unread, 0)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-full text-black"
        >
          <MessageSquare className="h-5 w-5" />
          {totalUnread > 0 && (
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white font-bold">
              {totalUnread}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-80 p-0 bg-white shadow-xl border-slate-200"
      >
        <DropdownMenuLabel className="px-4 py-3 font-bold text-base">
          Mensagens
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="m-0" />
        <div className="max-h-[350px] overflow-y-auto">
          {chats.length > 0 ? (
            chats.map((chat) => <ChatItem key={chat.id} {...chat} />)
          ) : (
            <div className="p-8 text-center text-sm text-slate-500">
              Nenhuma conversa encontrada.
            </div>
          )}
        </div>
        <DropdownMenuSeparator className="m-0" />
        <div className="p-2">
          <DropdownMenuItem asChild className="p-0 focus:bg-transparent">
            <Link href="/chat" className="w-full">
              <Button
                variant="ghost"
                className="w-full text-blue-600 hover:text-blue-700 font-bold justify-center"
              >
                Ver todas as conversas
              </Button>
            </Link>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
