'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AppShell } from '@/components/app-shell'
import { calendarEvents } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { ChevronLeft, ChevronRight, Search, Users, Clock, MapPin, PartyPopper, Pencil } from 'lucide-react'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// Get events for a specific date
function getEventsForDate(date: Date) {
  const dateStr = date.toISOString().split('T')[0]
  return calendarEvents.filter(e => e.date === dateStr)
}

// Generate calendar grid
function generateCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startPadding = firstDay.getDay()
  const totalDays = lastDay.getDate()

  const days: (number | null)[] = []

  // Add padding for days before the first of the month
  for (let i = 0; i < startPadding; i++) {
    days.push(null)
  }

  // Add the days of the month
  for (let i = 1; i <= totalDays; i++) {
    days.push(i)
  }

  return days
}

export default function CalendarPage() {
  const [currentDate] = useState(new Date(2023, 9, 10)) // October 10, 2023
  const [selectedDate, setSelectedDate] = useState(10)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const days = generateCalendarDays(year, month)

  // Get upcoming events
  const upcomingEvents = calendarEvents.slice(0, 3)

  return (
    <AppShell>
      <header className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/10">
            <Image
              src="/avatars/parent-marie.jpg"
              alt="Profile"
              width={40}
              height={40}
              className="object-cover w-full h-full"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=marie`
              }}
            />
          </div>
          <span className="text-primary font-bold text-lg">Calendar</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-accent transition-colors">
          <Search className="w-5 h-5 text-primary" />
        </button>
      </header>

      <main className="px-5 pb-6">
        {/* Calendar Card */}
        <section className="mb-6">
          <div className="bg-card rounded-3xl p-5 shadow-sm">
            {/* Month Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                {MONTHS[month]} {year}
              </h2>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors">
                  <ChevronLeft className="w-4 h-4 text-foreground" />
                </button>
                <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors">
                  <ChevronRight className="w-4 h-4 text-foreground" />
                </button>
              </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-muted-foreground py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className="aspect-square" />
                }

                const isSelected = day === selectedDate
                const isToday = day === 10 // Mock today as Oct 10
                const date = new Date(year, month, day)
                const events = getEventsForDate(date)
                const hasSchoolEvent = events.some(e => e.type === 'school')
                const hasClassroomEvent = events.some(e => e.type === 'classroom')
                const hasParentEvent = events.some(e => e.type === 'parent')

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(day)}
                    className={cn(
                      'aspect-square rounded-full flex flex-col items-center justify-center relative transition-all',
                      isSelected
                        ? 'bg-primary text-primary-foreground'
                        : isToday
                        ? 'bg-primary/10 text-primary font-semibold'
                        : day < 24
                        ? 'text-muted-foreground/50'
                        : 'text-foreground hover:bg-accent'
                    )}
                  >
                    <span className="text-sm">{day}</span>
                    {(hasSchoolEvent || hasClassroomEvent || hasParentEvent) && (
                      <div className="flex gap-0.5 mt-0.5">
                        {hasSchoolEvent && (
                          <span className={cn('w-1 h-1 rounded-full', isSelected ? 'bg-primary-foreground' : 'bg-primary')} />
                        )}
                        {hasClassroomEvent && (
                          <span className={cn('w-1 h-1 rounded-full', isSelected ? 'bg-primary-foreground' : 'bg-emerald-500')} />
                        )}
                        {hasParentEvent && (
                          <span className={cn('w-1 h-1 rounded-full', isSelected ? 'bg-primary-foreground' : 'bg-rose-500')} />
                        )}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground">School Event</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-muted-foreground">Classroom</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-xs text-muted-foreground">Parent Action</span>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Upcoming</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className={cn(
                  'rounded-2xl p-5 relative overflow-hidden',
                  event.rsvpRequired && event.rsvpStatus === 'pending'
                    ? 'bg-gradient-to-br from-emerald-50 to-teal-50'
                    : 'bg-card shadow-sm'
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'text-xs font-bold px-2 py-1 rounded-full',
                      event.type === 'school'
                        ? 'bg-primary/10 text-primary'
                        : event.type === 'classroom'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    )}>
                      OCT {event.date.split('-')[2]}
                    </span>
                  </div>
                  {event.type === 'school' && <Users className="w-5 h-5 text-muted-foreground" />}
                  {event.type === 'classroom' && <Pencil className="w-5 h-5 text-muted-foreground" />}
                  {event.rsvpRequired && <PartyPopper className="w-5 h-5 text-amber-500" />}
                </div>

                <h3 className="font-semibold text-foreground text-lg mb-2">{event.title}</h3>

                {event.startTime && (
                  <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4" />
                    {event.startTime} - {event.endTime}
                  </p>
                )}

                {event.location && (
                  <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </p>
                )}

                {event.description && (
                  <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
                )}

                {event.rsvpRequired && (
                  <div>
                    {event.rsvpStatus === 'pending' && (
                      <>
                        <div className="flex items-center gap-2 text-sm text-rose-600 mb-3">
                          <span className="w-2 h-2 bg-rose-500 rounded-full" />
                          RSVP Needed
                        </div>
                        <div className="flex gap-3">
                          <button className="flex-1 bg-primary text-primary-foreground py-2.5 px-4 rounded-full font-medium text-sm hover:bg-primary/90 transition-colors">
                            Going
                          </button>
                          <button className="flex-1 bg-card text-foreground py-2.5 px-4 rounded-full font-medium text-sm border border-border hover:bg-accent transition-colors">
                            {"Can't Make It"}
                          </button>
                        </div>
                      </>
                    )}
                    {event.rsvpStatus !== 'pending' && (
                      <button className="w-full bg-secondary text-foreground py-2.5 px-4 rounded-full font-medium text-sm hover:bg-accent transition-colors">
                        Add to Calendar
                      </button>
                    )}
                  </div>
                )}

                {!event.rsvpRequired && (
                  <button className="w-full bg-secondary text-foreground py-2.5 px-4 rounded-full font-medium text-sm hover:bg-accent transition-colors">
                    Add to Calendar
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  )
}
