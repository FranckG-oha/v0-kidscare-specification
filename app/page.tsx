import { AppShell } from '@/components/app-shell'
import { AppHeader } from '@/components/app-header'
import { ChildCard } from '@/components/child-card'
import { ActivityCard } from '@/components/activity-card'
import { WeatherCard } from '@/components/weather-card'
import { children, currentParent, todayActivities, healthSnapshot, weather, quickStats } from '@/lib/mock-data'
import { Utensils, Image as ImageIcon, FileText, Heart, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const quickStatIcons: Record<string, typeof Utensils> = {
  utensils: Utensils,
  image: ImageIcon,
  'file-text': FileText,
}

export default function HomePage() {
  const today = new Date()
  const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <AppShell>
      <AppHeader />

      <main className="px-5 pb-6">
        {/* Greeting */}
        <section className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-1">
            Good morning,
            <br />
            {currentParent.name}
          </h1>
          <p className="text-muted-foreground">{formattedDate}</p>
        </section>

        {/* Children Cards */}
        <section className="mb-6">
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
            {children.map((child) => (
              <Link key={child.id} href={`/children?id=${child.id}`}>
                <ChildCard child={child} />
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-8">
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
            {quickStats.map((stat, index) => {
              const Icon = quickStatIcons[stat.icon]
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-card rounded-full px-4 py-2 shadow-sm flex-shrink-0"
                >
                  {Icon && <Icon className="w-4 h-4 text-primary" />}
                  <span className="text-sm font-medium text-foreground whitespace-nowrap">
                    {stat.label}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Today's Timeline */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Today</h2>
            <Link
              href="/children"
              className="text-sm font-semibold text-primary flex items-center gap-1 hover:underline"
            >
              View Full Day
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {todayActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </section>

        {/* Health Snapshot */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-rose-500" />
            <h2 className="text-xl font-bold text-foreground">Health Snapshot</h2>
          </div>
          <div className="bg-card rounded-2xl p-5 shadow-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Last Nap</p>
                <p className="font-semibold text-foreground">
                  {healthSnapshot.lastNap.time}{' '}
                  <span className="text-muted-foreground font-normal">
                    ({healthSnapshot.lastNap.duration})
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Mood</p>
                <p className="font-semibold text-foreground flex items-center gap-2">
                  {healthSnapshot.mood}
                  <span className="text-emerald-500">☺</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Weather */}
        <section>
          <WeatherCard
            temperature={weather.temperature}
            condition={weather.condition}
            suggestion={weather.suggestion}
          />
        </section>
      </main>
    </AppShell>
  )
}
