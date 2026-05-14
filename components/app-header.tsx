"use client"

import { Search } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface AppHeaderProps {
  showSearch?: boolean
  title?: string
}

export function AppHeader({ showSearch = true, title }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
          <Image
            src="/logo.png"
            alt="Digital Sanctuary"
            width={40}
            height={40}
            className="object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
            }}
          />
          <span className="absolute inset-0 flex items-center justify-center text-primary font-bold text-sm">
            DS
          </span>
        </div>
        <span className="text-primary font-bold text-lg tracking-tight">
          {title || 'Digital Sanctuary'}
        </span>
      </div>
      {showSearch && (
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-accent transition-colors"
          aria-label="Search"
        >
          <Search className="w-5 h-5 text-primary" />
        </button>
      )}
    </header>
  )
}
