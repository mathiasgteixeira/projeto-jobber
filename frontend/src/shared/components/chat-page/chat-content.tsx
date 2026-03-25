'use client'

import { useState, useEffect, useRef } from 'react'
import { ChatHeader } from './chat-header'
import { Loader2, MessageCircle, Send } from 'lucide-react'
import { cn } from '@/shared/lib'
import { socket } from '@/shared/lib/socket'
import { playMessageSentSound } from '@/shared/lib/sounds'
import type { UserType } from '@/features/auth'
import { MessageType, ChatType } from './index'
import { BASE_URL } from '@/shared/lib/api/constants'

type ChatContentProps = {
  activeChat: ChatType
  messages: MessageType[]
  isLoadingMessages?: boolean
  currentUser: UserType | null
  onMessageSent: (newMessage: MessageType) => void
}

export function ChatContent({
  activeChat,
  messages,
  isLoadingMessages = false,
  currentUser,
  onMessageSent
}: ChatContentProps) {
  const [message, setMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (!isLoadingMessages) scrollToBottom()
  }, [messages, isLoadingMessages])

  const isFinished =
    activeChat.status === 'COMPLETED' ||
    activeChat.status === 'Finalizado' ||
    activeChat.status === 'CANCELLED'

  const handleSendMessage = async () => {
    if (!message.trim() || isFinished) return
    const messageContent = message
    setMessage('')

    try {
      const response = await fetch(
        `${BASE_URL}/v1/service/${activeChat.id}/chat`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: messageContent })
        }
      )

      const result = await response.json()

      if (result.success) {
        onMessageSent(result.data)
        playMessageSentSound()
        socket.emit('send_message', {
          serviceId: activeChat.id,
          message: result.data
        })
      }
    } catch (err) {
      console.error('Erro no envio:', err)
    }
  }

  return (
    <div className="flex flex-col h-full bg-white relative">
      <ChatHeader
        name={activeChat.name}
        avatarUrl={activeChat.avatarUrl}
        service={activeChat.service}
        status={activeChat.status}
        otherRole={activeChat.otherRole}
      />

      <div className="flex-1 overflow-y-auto p-8 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto flex min-h-full flex-col gap-6">
          {isLoadingMessages ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
              <Loader2
                className="h-9 w-9 animate-spin text-slate-400"
                strokeWidth={1.5}
              />
              <p className="text-xs text-slate-400">Carregando mensagens…</p>
            </div>
          ) : (
            <>
              {messages.length === 0 && !isFinished && (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-200/80 text-slate-400">
                    <MessageCircle className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                  <p className="max-w-xs text-sm leading-relaxed text-slate-500">
                    Ainda não há nada aqui…{' '}
                    <span className="font-medium text-slate-600">
                      Diga um oi =D!
                    </span>
                  </p>
                </div>
              )}

              {messages.map((msg, index) => {
                const senderId = msg.sender?.id || msg.senderId || msg.userId
                const myId = currentUser?.id

                const isMine =
                  !!myId &&
                  !!senderId &&
                  String(senderId).trim() === String(myId)

                return (
                  <div
                    key={msg.id || index}
                    className={`flex items-start gap-3 w-full ${isMine ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {!isMine && (
                      <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-400 shrink-0">
                        {msg.sender?.name?.charAt(0).toUpperCase() || '?'}
                      </div>
                    )}

                    <div
                      className={cn(
                        'max-w-[70%] p-4 rounded-2xl shadow-sm transition-colors',
                        isMine
                          ? 'bg-[#0F172A] text-white rounded-tr-none !important'
                          : 'bg-white border border-slate-200 text-slate-600 rounded-tl-none !important'
                      )}
                    >
                      <p className="text-sm font-medium wrap-break-word">
                        {msg.content}
                      </p>
                      <span
                        className={cn(
                          'text-[9px] mt-2 block',
                          isMine ? 'text-white/50 text-right' : 'text-slate-400'
                        )}
                      >
                        {msg.createdAt
                          ? new Date(msg.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                          : ''}
                      </span>
                    </div>
                  </div>
                )
              })}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <div
          className={cn(
            'max-w-4xl mx-auto flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-2 shadow-inner',
            isFinished && 'opacity-50'
          )}
        >
          <input
            type="text"
            value={message}
            disabled={isFinished}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={
              isFinished ? 'Conversa encerrada.' : 'Digite sua mensagem...'
            }
            className="flex-1 bg-transparent border-none text-sm outline-none py-2 text-slate-700"
          />
          <button
            onClick={handleSendMessage}
            disabled={isFinished || !message.trim()}
            className="bg-[#0F172A] text-white h-10 w-10 rounded-full flex items-center justify-center shadow-lg active:scale-95"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
