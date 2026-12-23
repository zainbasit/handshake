import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Zain Basit — Cloud Engineer',
  description:
    'Cloud Engineer specializing in cloud infrastructure, virtualization, AI integration, and enterprise technology solutions.',
}

const linkedInUrl = 'https://linkedin.com/in/zainbasit'
const gitHubUrl = 'https://github.com/zainbasit'

export default function CallingCardPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-6 py-16">
      <article className="flex w-full max-w-xl flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm">
        <div aria-hidden="true" className="h-3 bg-primary" />
        <div className="flex flex-col gap-8 p-8 sm:p-12">
          <header className="flex flex-col gap-2">
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">Zain Basit</h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              <a
                href={gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                Now on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
            <p className="text-lg font-semibold uppercase tracking-wider text-primary">Cloud Engineer</p>
          </header>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">
            Cloud Engineer specializing in cloud infrastructure, virtualization, AI integration, and enterprise
            technology solutions.
          </p>
          <div className="flex flex-col gap-2 border-t border-border pt-6">
            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Reach me</span>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-lg font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
            >
              linkedin.com/in/zainbasit
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </article>
    </main>
  )
}
