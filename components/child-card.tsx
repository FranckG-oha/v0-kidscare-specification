"use client"

import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Child } from '@/lib/mock-data'

interface ChildCardProps {
  child: Child
  onClick?: () => void
}

export function ChildCard({ child, onClick }: ChildCardProps) {
  const statusColor = {
    present: 'bg-emerald-500',
    absent: 'bg-amber-500',
    pickup: 'bg-blue-500',
  }

  const statusLabel = {
    present: 'Present',
    absent: 'Absent',
    pickup: 'Pickup',
  }

  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 w-40 bg-card rounded-3xl p-4 shadow-sm hover:shadow-md transition-all duration-200 text-left group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="relative">
          <div className="w-14 h-14 rounded-full overflow-hidden bg-muted">
            <Image
              src={child.avatar}
              alt={child.name}
              width={56}
              height={56}
              className="object-cover w-full h-full"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`
              }}
            />
          </div>
          <div
            className={cn(
              'absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card',
              statusColor[child.status]
            )}
          />
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <h3 className="font-semibold text-foreground">{child.name}</h3>
      <p className="text-sm text-muted-foreground">{child.classroom}</p>
      <div className="flex items-center gap-1.5 mt-2">
        <span
          className={cn(
            'w-2 h-2 rounded-full',
            statusColor[child.status]
          )}
        />
        <span className="text-xs font-medium text-emerald-600">
          {statusLabel[child.status]}
        </span>
      </div>
    </button>
  )
}
