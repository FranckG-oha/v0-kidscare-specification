'use client'

import Image from 'next/image'
import { AppShell } from '@/components/app-shell'
import { AppHeader } from '@/components/app-header'
import { authorizedContacts } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { UserPlus, QrCode, MoreVertical, Shield } from 'lucide-react'

export default function AccountPage() {
  return (
    <AppShell>
      <AppHeader />

      <main className="px-5 pb-6">
        {/* Title */}
        <section className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Security & Pickup
          </h1>
          <p className="text-muted-foreground">
            Manage the trusted individuals authorized to pick up your children.
          </p>
        </section>

        {/* Add New Contact */}
        <section className="mb-8">
          <div className="bg-card rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Add New Contact</h3>
              <p className="text-sm text-muted-foreground">
                Authorize a new family member or caregiver
              </p>
            </div>
            <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-primary/90 transition-colors">
              <UserPlus className="w-4 h-4" />
              Add Person
            </button>
          </div>
        </section>

        {/* Active Authorizations */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Active Authorizations
          </h2>
          <div className="space-y-4">
            {authorizedContacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-card rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <Image
                      src={contact.avatar}
                      alt={contact.name}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${contact.name}`
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg">
                      {contact.name}
                    </h3>
                    <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-medium mt-1">
                      {contact.relationship}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex-1 bg-secondary text-foreground py-3 px-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 hover:bg-accent transition-colors">
                    <QrCode className="w-4 h-4 text-primary" />
                    Show Code
                  </button>
                  <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors">
                    <MoreVertical className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security Protocols */}
        <section>
          <div className="bg-secondary/50 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Security Protocols
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Authorized persons must present their personal QR code upon arrival.
                  IDs may still be requested for unfamiliar individuals to ensure the
                  highest safety standards.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  )
}
