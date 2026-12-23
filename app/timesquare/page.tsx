import type { Metadata } from 'next'
import { EventDetails } from '@/components/event-details'

export const metadata: Metadata = {
  title: 'Timesquare — December 1, 2027 — Times Square, NYC',
  description: 'Timesquare, for New Yorkers. December 1, 2027 in Times Square, NYC. No sign-up needed.',
}

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-16 md:py-24">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground text-lg font-bold text-primary">
              T
            </span>
            <span className="text-sm font-medium uppercase tracking-widest">Times Square, NYC</span>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-balance text-6xl font-bold tracking-tight md:text-8xl">Timesquare</h1>
            <p className="text-pretty text-xl leading-relaxed md:text-2xl">
              <time dateTime="2027-12-01">December 1, 2027</time>
              {' · For New Yorkers'}
            </p>
          </div>
        </div>
      </header>

      <section aria-labelledby="details-heading" className="mx-auto w-full max-w-4xl px-6 py-16">
        <h2 id="details-heading" className="sr-only">
          Event details
        </h2>
        <EventDetails />
      </section>

      <footer className="mt-auto border-t border-border">
        <p className="mx-auto w-full max-w-4xl px-6 py-6 text-sm text-muted-foreground">
          {'Timesquare — 12/01/2027 — Times Square, NYC'}
        </p>
      </footer>
    </main>
  )
}
