'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AppShell } from '@/components/app-shell'
import { AppHeader } from '@/components/app-header'
import { currentParent, children } from '@/lib/mock-data'
import { 
  CreditCard, 
  Shield, 
  User, 
  Lock, 
  Settings, 
  HelpCircle, 
  ChevronRight,
  Bell,
  LogOut,
  Languages
} from 'lucide-react'

const accountSections = [
  {
    title: 'Family',
    items: [
      {
        href: '/account/profile',
        icon: User,
        label: 'My Profile',
        description: 'Name, photo, contact info',
      },
      {
        href: '/account/children',
        icon: User,
        label: 'My Children',
        description: 'Manage linked children',
        badge: children.length.toString(),
      },
    ],
  },
  {
    title: 'Payments',
    items: [
      {
        href: '/account/payments',
        icon: CreditCard,
        label: 'Payments Hub',
        description: 'Invoices and payment history',
        alert: true,
      },
    ],
  },
  {
    title: 'Safety',
    items: [
      {
        href: '/account/security-pickup',
        icon: Shield,
        label: 'Security & Pickup',
        description: 'Authorized persons & QR codes',
      },
      {
        href: '/account/settings/security',
        icon: Lock,
        label: 'Account Security',
        description: 'Password & biometric settings',
      },
    ],
  },
  {
    title: 'Preferences',
    items: [
      {
        href: '/account/settings/notifications',
        icon: Bell,
        label: 'Notifications',
        description: 'Manage alert preferences',
      },
      {
        href: '/account/settings/language',
        icon: Languages,
        label: 'Language',
        description: 'English (US)',
      },
      {
        href: '/account/settings',
        icon: Settings,
        label: 'App Settings',
        description: 'Theme, data usage',
      },
    ],
  },
  {
    title: 'Support',
    items: [
      {
        href: '/account/help',
        icon: HelpCircle,
        label: 'Help & Support',
        description: 'FAQ and contact support',
      },
    ],
  },
]

export default function AccountPage() {
  return (
    <AppShell>
      <AppHeader />

      <main className="px-5 pb-6">
        {/* Profile Header */}
        <section className="mb-8 animate-slide-up">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-primary/10 ring-4 ring-primary/20">
                <Image
                  src={currentParent.avatar}
                  alt={currentParent.name}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentParent.name}`
                  }}
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center ring-2 ring-white">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">
                {currentParent.name}
              </h1>
              <p className="text-muted-foreground text-sm">
                {currentParent.email}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Parent of {children.map(c => c.name).join(' & ')}
              </p>
            </div>
          </div>
        </section>

        {/* Account Sections */}
        <div className="space-y-6">
          {accountSections.map((section, sectionIndex) => (
            <section 
              key={section.title} 
              className="animate-slide-up"
              style={{ animationDelay: `${(sectionIndex + 1) * 0.05}s` }}
            >
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
                {section.title}
              </h2>
              <div className="bg-card rounded-2xl shadow-sm overflow-hidden">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-4 p-4 hover:bg-accent/50 active:bg-accent transition-colors card-hover"
                      style={{
                        borderBottom: itemIndex < section.items.length - 1 ? '1px solid var(--border)' : 'none'
                      }}
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground">
                            {item.label}
                          </p>
                          {item.badge && (
                            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                              {item.badge}
                            </span>
                          )}
                          {item.alert && (
                            <span className="w-2 h-2 bg-destructive rounded-full animate-pulse-gentle" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {item.description}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    </Link>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Logout Button */}
        <section className="mt-8 animate-slide-up" style={{ animationDelay: '0.35s' }}>
          <button className="w-full flex items-center justify-center gap-2 p-4 bg-destructive/10 text-destructive rounded-2xl font-medium btn-press hover:bg-destructive/20 transition-colors">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </section>

        {/* App Version */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Digital Sanctuary v1.0.0
        </p>
      </main>
    </AppShell>
  )
}
