'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AppShell } from '@/components/app-shell'
import { children, paymentHistory } from '@/lib/mock-data'
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight } from 'lucide-react'

// Mock invoice data
const currentInvoice = {
  total: 320,
  dueDate: 'April 30',
  breakdown: [
    {
      child: children[0],
      items: [
        { label: 'Monthly fee - Sunflower Class', amount: 250 },
        { label: 'Meals (April)', amount: 40 },
      ],
      subtotal: 290,
    },
    {
      child: children[1],
      items: [
        { label: 'Monthly fee - Buttercup Class', amount: 220 },
        { label: 'After School Art', amount: 30 },
      ],
      subtotal: 30,
    },
  ],
}

export default function PaymentsPage() {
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
          <div className="w-10" />
        </div>
      </header>

      <main className="px-5 pb-6">
        {/* Title */}
        <section className="mb-6 animate-slide-up">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Payments Hub
          </h1>
          <p className="text-muted-foreground">
            Manage your family&apos;s tuition, activity fees, and view your transaction history securely.
          </p>
        </section>

        {/* Current Invoice Card */}
        <section className="mb-8 animate-slide-up stagger-1">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-6 text-primary-foreground shadow-lg shadow-primary/20">
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-2">
              Current Invoice
            </p>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold">&euro;{currentInvoice.total}</span>
              <span className="text-lg opacity-80">.00</span>
            </div>
            <div className="flex items-center gap-2 text-sm opacity-90 mb-6">
              <Calendar className="w-4 h-4" />
              <span>Due {currentInvoice.dueDate}</span>
            </div>
            <button className="w-full bg-white text-primary py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 btn-press hover:bg-white/90 transition-colors">
              Pay Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Tuition Breakdown */}
        <section className="mb-8 animate-slide-up stagger-2">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Tuition Breakdown
          </h2>
          <div className="space-y-4">
            {currentInvoice.breakdown.map((section) => (
              <div key={section.child.id} className="bg-card rounded-3xl p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                    <Image
                      src={section.child.avatar}
                      alt={section.child.name}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{section.child.name}</h3>
                    <p className="text-xs text-muted-foreground">{section.child.classroom}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {section.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <span className="text-sm font-medium text-foreground">&euro;{item.amount}.00</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border mt-4 pt-4 flex justify-between items-center">
                  <span className="font-medium text-foreground">Subtotal</span>
                  <span className="font-bold text-foreground">&euro;{section.subtotal}.00</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent History */}
        <section className="animate-slide-up stagger-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">
              Recent History
            </h2>
            <Link href="/account/payments/history" className="text-sm text-primary font-medium flex items-center gap-1">
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="bg-card rounded-3xl shadow-sm overflow-hidden">
            {paymentHistory.slice(0, 3).map((payment, index) => (
              <div 
                key={payment.id}
                className="flex items-center gap-4 p-4 hover:bg-accent/30 transition-colors"
                style={{
                  borderBottom: index < 2 ? '1px solid var(--border)' : 'none'
                }}
              >
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">{payment.description}</p>
                  <p className="text-sm text-muted-foreground">Paid {payment.date}</p>
                </div>
                <span className="font-semibold text-foreground">&euro;{payment.amount}.00</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  )
}
