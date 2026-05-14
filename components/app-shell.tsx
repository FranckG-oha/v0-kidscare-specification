import { ReactNode } from 'react'
import { BottomNav } from './bottom-nav'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background pb-24 max-w-lg mx-auto">
      {children}
      <BottomNav />
    </div>
  )
}
