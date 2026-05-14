'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AppShell } from '@/components/app-shell'
import { AppHeader } from '@/components/app-header'
import { conversations, currentParent } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Phone, MoreVertical, Plus, Smile, Mic, Send, Download, CheckCheck } from 'lucide-react'

export default function MessagesPage() {
  const [message, setMessage] = useState('')
  const conversation = conversations[0]
  const educator = conversation.educator

  return (
    <AppShell>
      <AppHeader />

      <main className="flex flex-col h-[calc(100vh-180px)]">
        {/* Educator Header */}
        <div className="px-5 mb-4">
          <div className="bg-card rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                  <Image
                    src={educator.avatar}
                    alt={educator.name}
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${educator.name}`
                    }}
                  />
                </div>
                {educator.online && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-card" />
                )}
              </div>
              <div>
                <h2 className="font-semibold text-foreground">{educator.name}</h2>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-amber-500 rounded-full" />
                  {educator.role}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors">
                <Phone className="w-5 h-5 text-primary" />
              </button>
              <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors">
                <MoreVertical className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 space-y-4">
          {/* Date separator */}
          <div className="flex justify-center">
            <span className="text-xs text-muted-foreground bg-secondary px-4 py-1.5 rounded-full">
              TODAY, OCT 24
            </span>
          </div>

          {/* Messages */}
          {conversation.messages.map((msg) => {
            const isMe = msg.senderId === currentParent.id
            return (
              <div
                key={msg.id}
                className={cn('flex gap-3', isMe && 'flex-row-reverse')}
              >
                {!isMe && (
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex-shrink-0 self-end">
                    <Image
                      src={msg.senderAvatar}
                      alt={msg.senderName}
                      width={32}
                      height={32}
                      className="object-cover w-full h-full"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.senderName}`
                      }}
                    />
                  </div>
                )}
                <div className={cn('max-w-[75%]', isMe && 'text-right')}>
                  <div
                    className={cn(
                      'rounded-2xl p-4',
                      isMe
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-card text-foreground rounded-bl-md shadow-sm'
                    )}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                    {msg.image && (
                      <div className="mt-3 rounded-xl overflow-hidden bg-muted">
                        <Image
                          src={msg.image}
                          alt={msg.imageName || 'Image'}
                          width={240}
                          height={200}
                          className="object-cover w-full"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300&h=200&fit=crop'
                          }}
                        />
                        {msg.imageName && (
                          <div className="p-2 bg-white/10 flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            <span className="text-xs">{msg.imageName}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div
                    className={cn(
                      'flex items-center gap-2 mt-1.5 text-xs text-muted-foreground',
                      isMe && 'justify-end'
                    )}
                  >
                    <span>{msg.timestamp}</span>
                    {isMe && <CheckCheck className="w-4 h-4 text-primary" />}
                  </div>
                </div>
              </div>
            )
          })}

          {/* Read indicator */}
          <div className="flex justify-end">
            <span className="text-xs text-primary font-medium">Read</span>
          </div>

          {/* Typing indicator */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex-shrink-0">
              <Image
                src={educator.avatar}
                alt={educator.name}
                width={32}
                height={32}
                className="object-cover w-full h-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${educator.name}`
                }}
              />
            </div>
            <div className="bg-muted rounded-2xl px-4 py-2 flex items-center gap-1">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-xs text-muted-foreground ml-2 italic">
                {educator.name} is typing...
              </span>
            </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="px-5 py-4 bg-background">
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors flex-shrink-0">
              <Plus className="w-5 h-5 text-muted-foreground" />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="w-full bg-card rounded-full px-4 py-3 pr-20 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button className="w-8 h-8 flex items-center justify-center hover:bg-accent rounded-full transition-colors">
                  <Smile className="w-5 h-5 text-muted-foreground" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-accent rounded-full transition-colors">
                  <Mic className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors flex-shrink-0">
              <Send className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>
        </div>
      </main>
    </AppShell>
  )
}
