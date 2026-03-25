'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ChatLayout } from './chat-layout'
import { ConversationList } from './conversation-list'
import { ChatContent } from './chat-content'
import { ChatServiceDetails } from './chat-service-details'
import { socket } from '@/shared/lib/socket'
import { playMessageReceivedSound } from '@/shared/lib/sounds'
import { useAuthContext } from '@/features/auth'
import { StatusType } from '@/features/services/enums'
import { BASE_URL } from '@/shared/lib/api/constants'

// Definição do tipo para o Frontend
export type ChatType = {
  id: string
  name: string
  avatarUrl?: string
  service: string
  lastMsg?: string
  time?: string
  unread: number
  price: string
  deadline: string // Receberá o endDate formatado
  status: string
  otherRole: 'creator' | 'jobber'
}

export type MessageType = {
  id: string
  content: string
  createdAt: string
  serviceId: string
  sender?: {
    id: string
    name: string
    avatarUrl?: string
  }
  senderId?: string
  senderName?: string
  userId?: string
}

// Interface ajustada para refletir o Banco de Dados
interface ApiServiceResponse {
  id: string
  title?: string
  description?: string
  price?: string
  startDate?: string
  endDate?: string | null
  status: string
  creatorId: string
  selectedUserId: string
  creator?: { name: string; avatarUrl?: string }
  selectedUser?: { name: string; avatarUrl?: string }
}

export function ChatPage() {
  const { user } = useAuthContext()
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const idFromUrl = searchParams.get('id')

  const [chats, setChats] = useState<ChatType[]>([])
  const [selectedChatId, setSelectedChatId] = useState<string | null>(idFromUrl)
  const [messages, setMessages] = useState<MessageType[]>([])
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)

  const activeChatRef = useRef<string | null>(null)

  useEffect(() => {
    setSelectedChatId(idFromUrl)
  }, [idFromUrl])

  useEffect(() => {
    activeChatRef.current = selectedChatId
  }, [selectedChatId])

  const handleSelectChat = useCallback(
    (id: string) => {
      setSelectedChatId(id)
      router.replace(`${pathname}?id=${encodeURIComponent(id)}`, {
        scroll: false
      })
    },
    [pathname, router]
  )

  useEffect(() => {
    async function loadMyChats() {
      if (!user) return
      try {
        const response = await fetch(
          `${BASE_URL}//v1/service/user/me`,
          {
            method: 'GET',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' }
          }
        )
        const result = await response.json()

        if (result.success && Array.isArray(result.data)) {
          const formattedChats = result.data
            .filter((service: ApiServiceResponse) => {
              const statusOk =
                service.status === StatusType.IN_PROGRESS ||
                service.status === StatusType.WAITING_APPROVAL
              const isParticipant =
                user.id === service.creatorId ||
                user.id === service.selectedUserId
              return Boolean(
                statusOk && service.selectedUserId && isParticipant
              )
            })
            .map((service: ApiServiceResponse): ChatType => {
              const isMeCreator = user.id === service.creatorId

              const otherPerson = isMeCreator
                ? service.selectedUser
                : service.creator

              return {
                id: service.id,
                name: otherPerson?.name || 'Usuário',
                avatarUrl: otherPerson?.avatarUrl ?? undefined,
                service: service.title || 'Serviço sem título',
                price: service.price || '0',
                deadline: service.endDate || '',
                status: service.status,
                otherRole: isMeCreator ? 'jobber' : 'creator',
                unread: 0
              }
            })
          setChats(formattedChats)
        }
      } catch (err) {
        console.error('Erro ao carregar chats:', err)
      }
    }
    loadMyChats()
  }, [user])

  //  Socket para mensagens em tempo real
  useEffect(() => {
    if (!user) return
    if (!socket.connected) socket.connect()

    socket.emit('user_connected', user.id)

    const handleMessage = (newMessage: MessageType) => {
      const msgServiceId = newMessage.serviceId
      const currentId = activeChatRef.current

      const senderId = newMessage.sender?.id || newMessage.senderId
      if (senderId !== user.id) {
        playMessageReceivedSound()
      }

      if (currentId === msgServiceId) {
        setMessages((prev) => {
          if (prev.some((m) => m.id === newMessage.id)) return prev
          return [...prev, newMessage]
        })
      }

      setChats((prevChats) =>
        prevChats.map((chat) => {
          if (chat.id === msgServiceId) {
            const isVisible = chat.id === activeChatRef.current
            return {
              ...chat,
              lastMsg: newMessage.content,
              unread: isVisible ? 0 : (chat.unread || 0) + 1
            }
          }
          return chat
        })
      )
    }

    socket.on('receive_message', handleMessage)
    return () => {
      socket.off('receive_message', handleMessage)
    }
  }, [user])

  useEffect(() => {
    if (!selectedChatId || !user) {
      setIsLoadingMessages(false)
      return
    }

    setMessages([])
    setIsLoadingMessages(true)

    socket.emit('join_chat', { serviceId: selectedChatId, userId: user.id })

    window.dispatchEvent(
      new CustomEvent('chat-active', { detail: { id: selectedChatId } })
    )

    let cancelled = false

    fetch(`${BASE_URL}/v1/service/${selectedChatId}/chat`, {
      credentials: 'include'
    })
      .then((res) => res.json())
      .then((response) => {
        if (cancelled) return
        setMessages(response.success ? response.data : [])
        setChats((prev) =>
          prev.map((c) => (c.id === selectedChatId ? { ...c, unread: 0 } : c))
        )
      })
      .catch(() => {
        if (cancelled) return
        setMessages([])
      })
      .finally(() => {
        if (!cancelled) setIsLoadingMessages(false)
      })

    return () => {
      cancelled = true
    }
  }, [selectedChatId, user])

  const activeChat = chats.find((c) => c.id === selectedChatId)

  return (
    <ChatLayout
      sidebar={
        <ConversationList
          chats={chats}
          selectedId={selectedChatId}
          onSelectChat={handleSelectChat}
        />
      }
      details={
        activeChat ? <ChatServiceDetails chat={activeChat} /> : undefined
      }
    >
      {activeChat ? (
        <ChatContent
          activeChat={activeChat}
          messages={messages}
          isLoadingMessages={isLoadingMessages}
          currentUser={user}
          onMessageSent={(newMsg) => {
            setMessages((prev) => {
              if (prev.some((m) => m.id === newMsg.id)) return prev
              return [...prev, newMsg]
            })

            setChats((prev) =>
              prev.map((c) =>
                c.id === activeChat.id
                  ? { ...c, lastMsg: newMsg.content, unread: 0 }
                  : c
              )
            )
          }}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center text-slate-400 bg-slate-50/50 p-8 text-center">
          <p>Selecione uma conversa para começar.</p>
        </div>
      )}
    </ChatLayout>
  )
}
