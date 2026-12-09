import { ArrowRight, BookOpen, Clock } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { GUIDES } from '@/data/guides'

export const metadata: Metadata = {
  title: 'Guides for PhD Applicants',
  description:
    'Practical guides for applying for a PhD in structural and civil engineering: how to apply, write a research proposal, find scholarships and email a potential supervisor.',
  alternates: { canonical: '/guides' },
  openGraph: { title: 'Guides for PhD Applicants', description: 'Practical guides for applying for a PhD in structural and civil engineering.' },
}

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="Guides for PhD applicants"
        description="Step-by-step advice for getting into a PhD in structural and civil engineering — from the first idea to the first email to a supervisor."
        breadcrumbs={[{ label: 'Guides', href: '/guides' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="group flex h-full flex-col rounded-lg border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <span className="flex items-center gap-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  <BookOpen className="size-4" aria-hidden="true" />
                  Guide
                  <span className="flex items-center gap-1 normal-case">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {guide.minutes} min read
                  </span>
                </span>
                <span className="mt-3 text-lg font-semibold group-hover:text-primary">{guide.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {guide.description}
                </span>
                <span className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                  Read the guide
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          Ready to look at real openings? Browse the current{' '}
          <Link href="/academic" className="font-medium text-primary underline underline-offset-2">
            PhD scholarships
          </Link>{' '}
          and{' '}
          <Link href="/academic-positions" className="font-medium text-primary underline underline-offset-2">
            academic positions
          </Link>
          , or find a supervisor in your field on the{' '}
          <Link href="/supervisors" className="font-medium text-primary underline underline-offset-2">
            Find a Supervisor
          </Link>{' '}
          page.
        </p>
      </div>
    </>
  )
}
