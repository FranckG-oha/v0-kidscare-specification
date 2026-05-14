"use client"

import { Utensils, Camera, FileText, MessageSquare, Clock, Palette } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { Activity } from '@/lib/mock-data'

interface ActivityCardProps {
  activity: Activity
}

const typeIcons = {
  meal: Utensils,
  art: Palette,
  outdoor: Camera,
  learning: FileText,
  nap: Clock,
  reminder: MessageSquare,
  note: FileText,
}

const typeLabels = {
  meal: 'LUNCH',
  art: 'ART TIME',
  outdoor: 'OUTDOOR',
  learning: 'LEARNING',
  nap: 'NAP',
  reminder: 'IMPORTANT',
  note: 'NOTE',
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const Icon = typeIcons[activity.type]

  if (activity.important) {
    return (
      <div className="bg-amber-50 rounded-2xl p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-4 h-4 text-amber-600" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-amber-600 tracking-wide">
                {typeLabels[activity.type]}
              </span>
              <span className="text-xs text-amber-500">{activity.time}</span>
            </div>
            <p className="text-sm font-semibold text-amber-800">{activity.title}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-muted-foreground tracking-wide">
              {activity.time}
            </span>
            <span className="text-xs text-primary font-medium">
              {typeLabels[activity.type]}
            </span>
          </div>
          <h4 className="font-semibold text-foreground">{activity.title}</h4>
          {activity.description && (
            <p className="text-sm text-muted-foreground mt-1">
              {activity.description}
            </p>
          )}
          {activity.image && (
            <div className="mt-3 rounded-xl overflow-hidden bg-muted aspect-video relative">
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
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
