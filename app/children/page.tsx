'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AppShell } from '@/components/app-shell'
import { AppHeader } from '@/components/app-header'
import { children, dailyReport, todayActivities } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Heart, Utensils, Moon, AlertTriangle, Smile } from 'lucide-react'

type TabType = 'today' | 'reports' | 'gallery' | 'evaluations'

export default function ChildrenPage() {
  const [selectedChildId, setSelectedChildId] = useState(children[0].id)
  const [activeTab, setActiveTab] = useState<TabType>('today')

  const selectedChild = children.find((c) => c.id === selectedChildId) || children[0]

  const tabs: { id: TabType; label: string }[] = [
    { id: 'today', label: 'Today' },
    { id: 'reports', label: 'Reports' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'evaluations', label: 'Evaluations' },
  ]

  return (
    <AppShell>
      <AppHeader />

      <main className="px-5 pb-6">
        {/* Child Selector */}
        <section className="mb-6">
          <div className="flex gap-3">
            {children.map((child) => (
              <button
                key={child.id}
                onClick={() => setSelectedChildId(child.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-full transition-all',
                  selectedChildId === child.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-foreground hover:bg-accent'
                )}
              >
                <div className="w-8 h-8 rounded-full overflow-hidden bg-muted">
                  <Image
                    src={child.avatar}
                    alt={child.name}
                    width={32}
                    height={32}
                    className="object-cover w-full h-full"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`
                    }}
                  />
                </div>
                <div className="text-left">
                  <span className="font-semibold text-sm">{child.name}</span>
                  <span className="text-[10px] uppercase tracking-wide opacity-75 block">
                    CYCLE_{child.id === 'c1' ? '0' : '2'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <section className="mb-6">
          <div className="flex gap-2 border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-4 py-3 text-sm font-medium transition-all relative',
                  activeTab === tab.id
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Important Reminder */}
        <section className="mb-6">
          <div className="bg-amber-50 rounded-2xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">
                  IMPORTANT REMINDER
                </span>
                <span className="text-xs text-amber-500">JUST NOW</span>
              </div>
              <p className="text-sm text-amber-800">
                Please pack extra wipes tomorrow for the scheduled messy play activity.
              </p>
            </div>
          </div>
        </section>

        {/* Date Header */}
        <section className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Tuesday</h1>
              <p className="text-muted-foreground">October 24, 2023</p>
            </div>
            <div className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5">
              <Smile className="w-4 h-4" />
              Happy & Playful
            </div>
          </div>
        </section>

        {/* Teacher Note */}
        <section className="mb-6">
          <div className="bg-card rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-4 h-4 text-rose-500" />
              <span className="text-xs font-bold text-rose-500 uppercase tracking-wide">
                {"TEACHER'S NOTE"}
              </span>
            </div>
            <p className="text-foreground leading-relaxed mb-4">
              {'"'}{dailyReport.teacherNote}{'"'}
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-muted overflow-hidden">
                <Image
                  src="/avatars/teacher.jpg"
                  alt={dailyReport.teacherName || 'Teacher'}
                  width={32}
                  height={32}
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=teacher`
                  }}
                />
              </div>
              <span className="text-sm text-muted-foreground">{dailyReport.teacherName}</span>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mb-6">
          <div className="grid grid-cols-2 gap-4">
            {/* Meals */}
            <div className="bg-card rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">Meals</span>
                <Utensils className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground mb-2">Ate well today</p>
              <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      'h-2 flex-1 rounded-full',
                      i <= (dailyReport.meals.lunch?.rating || 0)
                        ? 'bg-primary'
                        : 'bg-muted'
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Nap */}
            <div className="bg-card rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">Nap</span>
                <Moon className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold text-foreground">{dailyReport.nap?.duration}</p>
              <p className="text-xs text-muted-foreground">
                {dailyReport.nap?.start} - {dailyReport.nap?.end?.slice(-5)}
              </p>
            </div>

            {/* Diapers */}
            <div className="bg-card rounded-2xl p-4 shadow-sm col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground block mb-1">Diapers</span>
                  <span className="text-2xl font-bold text-foreground">{dailyReport.diapers}</span>
                  <span className="text-sm text-muted-foreground ml-1">Changes today</span>
                </div>
                <div className="text-4xl opacity-20">🧷</div>
              </div>
            </div>
          </div>
        </section>

        {/* Today Activities */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">{"Today's Activities"}</h2>
          <div className="space-y-4">
            {todayActivities
              .filter((a) => a.type === 'art' || a.type === 'learning')
              .map((activity) => (
                <div key={activity.id} className="bg-card rounded-2xl overflow-hidden shadow-sm">
                  {activity.image && (
                    <div className="aspect-video relative bg-muted">
                      <Image
                        src={activity.image}
                        alt={activity.title}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop'
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                        CREATIVE ARTS
                      </div>
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-1">{activity.title}</h3>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                </div>
              ))}

            {/* Language Activity */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm">
              <div className="aspect-video relative bg-rose-50">
                <Image
                  src="/activities/storytime.jpg"
                  alt="Interactive Story Time"
                  fill
                  className="object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop'
                  }}
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-rose-500 rounded-full" />
                  LANGUAGE
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1">Interactive Story Time</h3>
                <p className="text-sm text-muted-foreground">
                  {"Reading \"The Very Hungry Caterpillar\" with focus on identifying fruits and counting."}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  )
}
