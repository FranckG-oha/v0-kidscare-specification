'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AppShell } from '@/components/app-shell'
import { AppHeader } from '@/components/app-header'
import { notifications } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { FileText, MessageSquare, Calendar, Bell, CreditCard, ChevronRight } from 'lucide-react'

type FilterType = 'all' | 'children' | 'school' | 'payments'

const filters: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'children', label: 'My Children' },
  { id: 'school', label: 'School' },
  { id: 'payments', label: 'Payments' },
]

const typeIcons: Record<string, typeof FileText> = {
  report: FileText,
  message: MessageSquare,
  event: Calendar,
  reminder: Bell,
  payment: CreditCard,
}

export default function UpdatesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')

  // Group notifications by date
  const todayNotifications = notifications.filter(n => n.time.includes('AM') || n.time.includes('PM'))
  const yesterdayNotifications = notifications.filter(n => n.time.includes('Yesterday'))

  return (
    <AppShell>
      <main className="px-5 pb-6">
        {/* Title */}
        <h1 className="text-3xl font-bold text-foreground mb-6 pt-4">
          Notifications
        </h1>

        {/* Filters */}
        <section className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                  activeFilter === filter.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-foreground hover:bg-accent'
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </section>

        {/* Today */}
        {todayNotifications.length > 0 && (
          <section className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Today</h2>
            <div className="space-y-3">
              {todayNotifications.map((notification) => {
                const Icon = typeIcons[notification.type] || Bell
                return (
                  <div
                    key={notification.id}
                    className={cn(
                      'bg-card rounded-2xl p-4 shadow-sm relative',
                      !notification.read && 'border-l-4 border-primary'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
                        notification.type === 'report' ? 'bg-primary/10' :
                        notification.type === 'message' ? 'bg-rose-100' :
                        notification.type === 'event' ? 'bg-emerald-100' :
                        'bg-secondary'
                      )}>
                        {notification.senderAvatar ? (
                          <Image
                            src={notification.senderAvatar}
                            alt=""
                            width={40}
                            height={40}
                            className="rounded-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                            }}
                          />
                        ) : (
                          <Icon className={cn(
                            'w-5 h-5',
                            notification.type === 'report' ? 'text-primary' :
                            notification.type === 'message' ? 'text-rose-500' :
                            notification.type === 'event' ? 'text-emerald-600' :
                            'text-muted-foreground'
                          )} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">
                            {notification.title}
                          </h3>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-xs text-muted-foreground">
                              {notification.time}
                            </span>
                            {!notification.read && (
                              <span className="w-2 h-2 rounded-full bg-primary" />
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {notification.description}
                        </p>
                        {notification.actionLabel && (
                          <button className="text-sm font-medium text-primary mt-2 hover:underline flex items-center gap-1">
                            {notification.actionLabel}
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Yesterday */}
        {yesterdayNotifications.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-4">Yesterday</h2>
            <div className="space-y-3">
              {yesterdayNotifications.map((notification) => {
                const Icon = typeIcons[notification.type] || Bell
                return (
                  <div
                    key={notification.id}
                    className={cn(
                      'bg-card rounded-2xl p-4 shadow-sm',
                      notification.type === 'event' && 'bg-gradient-to-br from-emerald-50 to-teal-50'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
                        notification.type === 'event' ? 'bg-emerald-100' :
                        notification.type === 'reminder' ? 'bg-secondary' :
                        'bg-secondary'
                      )}>
                        <Icon className={cn(
                          'w-5 h-5',
                          notification.type === 'event' ? 'text-emerald-600' :
                          'text-muted-foreground'
                        )} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">
                            {notification.title}
                          </h3>
                          <span className="text-xs text-muted-foreground flex-shrink-0">
                            {notification.time}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {notification.description}
                        </p>
                        {notification.type === 'event' && (
                          <div className="flex gap-3 mt-3">
                            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                              Accept
                            </button>
                            <button className="bg-white text-foreground px-4 py-2 rounded-full text-sm font-medium border border-border hover:bg-accent transition-colors">
                              Decline
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </main>
    </AppShell>
  )
}
