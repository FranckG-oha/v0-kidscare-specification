'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AppShell } from '@/components/app-shell'
import { authorizedContacts } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { UserPlus, QrCode, MoreVertical, Shield, ArrowLeft, X, Check } from 'lucide-react'

export default function SecurityPickupPage() {
  const [showQrModal, setShowQrModal] = useState<string | null>(null)
  const selectedContact = authorizedContacts.find(c => c.id === showQrModal)

  return (
    <AppShell>
      {/* Custom Header with Back Button */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl">
        <div className="flex items-center justify-between px-5 py-4">
          <Link 
            href="/account" 
            className="flex items-center gap-2 text-primary btn-press"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Account</span>
          </Link>
          <div className="w-10" /> {/* Spacer for centering */}
        </div>
      </header>

      <main className="px-5 pb-6">
        {/* Title */}
        <section className="mb-6 animate-slide-up">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Security & Pickup
          </h1>
          <p className="text-muted-foreground">
            Manage the trusted individuals authorized to pick up your children.
          </p>
        </section>

        {/* Add New Contact */}
        <section className="mb-8 animate-slide-up stagger-1">
          <div className="bg-card rounded-3xl p-5 shadow-sm flex items-center justify-between card-hover">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Add New Contact</h3>
              <p className="text-sm text-muted-foreground">
                Authorize a new family member or caregiver
              </p>
            </div>
            <button className="bg-primary text-primary-foreground px-5 py-3 rounded-full font-medium text-sm flex items-center gap-2 btn-press hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <UserPlus className="w-4 h-4" />
              Add Person
            </button>
          </div>
        </section>

        {/* Active Authorizations */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4 animate-slide-up stagger-2">
            Active Authorizations
          </h2>
          <div className="space-y-4">
            {authorizedContacts.map((contact, index) => (
              <div
                key={contact.id}
                className={cn(
                  "bg-card rounded-3xl p-5 shadow-sm animate-slide-up card-hover",
                  `stagger-${index + 3}`
                )}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-muted flex-shrink-0 ring-2 ring-primary/10">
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
                    <p className="text-xs text-muted-foreground mt-2">
                      Authorized for all children
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setShowQrModal(contact.id)}
                    className="flex-1 bg-secondary text-foreground py-3.5 px-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 btn-press hover:bg-accent transition-all"
                  >
                    <QrCode className="w-4 h-4 text-primary" />
                    Show Code
                  </button>
                  <button className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center btn-press hover:bg-accent transition-colors">
                    <MoreVertical className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security Protocols */}
        <section className="animate-slide-up stagger-6">
          <div className="bg-primary/5 rounded-3xl p-5">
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

      {/* QR Code Modal */}
      {showQrModal && selectedContact && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setShowQrModal(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          
          {/* Modal */}
          <div 
            className="relative bg-card rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowQrModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center btn-press"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-muted mx-auto mb-3">
                <Image
                  src={selectedContact.avatar}
                  alt={selectedContact.name}
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground">{selectedContact.name}</h3>
              <p className="text-sm text-muted-foreground">{selectedContact.relationship}</p>
            </div>
            
            {/* QR Code Placeholder */}
            <div className="bg-white p-6 rounded-2xl mb-4">
              <div className="aspect-square bg-foreground/5 rounded-xl flex items-center justify-center">
                <div className="grid grid-cols-5 gap-1">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "w-6 h-6 rounded-sm",
                        Math.random() > 0.4 ? "bg-foreground" : "bg-transparent"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-success">
              <Check className="w-4 h-4" />
              <span className="text-sm font-medium">Valid pickup authorization</span>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}
