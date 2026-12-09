import type { Metadata } from 'next'
import Link from 'next/link'
import { MoreGuides } from '@/components/guides/more-guides'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { GUIDES_PUBLISHED, getGuide } from '@/data/guides'
import { SITE_NAME, SITE_URL } from '@/lib/format'

const guide = getGuide('how-to-apply-for-a-phd')!

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: {
    title: guide.title,
    description: guide.description,
    type: 'article',
  },
}

export default function GuidePage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    datePublished: GUIDES_PUBLISHED,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  }

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <PageHeader
        eyebrow="Guides · PhD applications"
        title={guide.title}
        description={guide.description}
        breadcrumbs={[
          { label: 'Guides', href: '/guides' },
          { label: 'How to apply for a PhD', href: `/guides/${guide.slug}` },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed sm:px-6 lg:px-8">
        <p className="text-muted-foreground">Published 9 December 2026 · {guide.minutes} min read</p>

        <p className="mt-4 text-muted-foreground">
          A PhD application is not one form. It is a sequence: pick a research direction, find a
          supervisor who works on it, secure funding, then apply through the university. Most
          rejections happen before the form is ever opened — the topic does not fit the group, or
          there is no funding for it. Work through the steps below in order and the form itself
          becomes the easy part.
        </p>

        <h2 className="mt-8 text-lg font-semibold">1. Decide what you want to research</h2>
        <p className="mt-2 text-muted-foreground">
          You do not need a finished research question yet, but you do need a direction narrow
          enough to search with: seismic design of bridges, sustainable concrete, geotechnical
          modelling, water infrastructure, structural health monitoring. Read recent papers in that
          area and note which groups publish on it. A PhD is three to four years on one problem, so
          pick something you will still care about in year three.
        </p>

        <h2 className="mt-8 text-lg font-semibold">2. Find a supervisor before you apply</h2>
        <p className="mt-2 text-muted-foreground">
          At most universities, an application without a supervisor who has agreed to take you on
          goes nowhere. Search for academics working in your area, read their recent papers, then
          email the best match with a short, specific message about their work and your idea. Our{' '}
          <Link href="/supervisors" className="font-medium text-primary underline underline-offset-2">
            Find a Supervisor
          </Link>{' '}
          directory lists academics in structural and civil engineering with their research fields
          and published contact details. See also our guide on{' '}
          <Link
            href="/guides/how-to-email-a-potential-supervisor"
            className="font-medium text-primary underline underline-offset-2"
          >
            how to email a potential supervisor
          </Link>
          .
        </p>

        <h2 className="mt-8 text-lg font-semibold">3. Sort out funding</h2>
        <p className="mt-2 text-muted-foreground">
          Check whether the position is already funded. Many PhD openings on this board are
          advertised with a scholarship attached — the funding, stipend and tuition cover are
          stated on the listing. If you are applying to an unfunded opening, you will need a
          scholarship of your own: a university scholarship, a government scheme, or an industry or
          external funder. Apply for funding and admission in parallel where the university allows
          it, because scholarship deadlines are often earlier than admission deadlines. Our guide
          on{' '}
          <Link
            href="/guides/how-to-find-phd-scholarships"
            className="font-medium text-primary underline underline-offset-2"
          >
            how to find PhD scholarships
          </Link>{' '}
          explains where scholarships come from and what &ldquo;fully funded&rdquo; covers.
        </p>

        <h2 className="mt-8 text-lg font-semibold">4. Prepare your documents</h2>
        <p className="mt-2 text-muted-foreground">
          Most universities ask for the same set: a CV, academic transcripts, degree certificates,
          a research proposal, two or three reference letters, and proof of English proficiency if
          your previous degree was not in English. Start the reference letters early — referees
          need weeks, not days. Your research proposal is the document that matters most; it shows
          you can think like a researcher, not just list grades. See our guide on{' '}
          <Link
            href="/guides/how-to-write-a-research-proposal"
            className="font-medium text-primary underline underline-offset-2"
          >
            how to write a research proposal
          </Link>
          .
        </p>

        <h2 className="mt-8 text-lg font-semibold">5. Submit the application</h2>
        <p className="mt-2 text-muted-foreground">
          Apply through the university&apos;s own admissions portal — never through an agent or an
          aggregator. Every listing on this board links to the university&apos;s official page, and
          the closing date on the listing is the date that counts. Double-check the documents
          upload correctly (a corrupted PDF is a common silent failure) and keep the confirmation
          email.
        </p>

        <h2 className="mt-8 text-lg font-semibold">6. What happens after you apply</h2>
        <p className="mt-2 text-muted-foreground">
          Shortlisted applicants are usually invited to an interview — often a video call with the
          supervisor and sometimes a second academic. Expect questions about your proposal, your
          previous research experience, and why this group. Offers can take weeks or months, and
          funded positions sometimes go to a reserve candidate if the first choice declines, so a
          slow reply is not a rejection. While you wait, keep applying: a realistic application
          round is several positions, not one.
        </p>

        <h2 className="mt-8 text-lg font-semibold">A realistic timeline</h2>
        <p className="mt-2 text-muted-foreground">
          Start six to twelve months before you want to begin. Months one to three: narrow the
          topic and contact supervisors. Months three to six: write the proposal, gather documents
          and references, and apply for scholarships. Months six to twelve: applications,
          interviews and offers. The whole process is slower than most applicants expect, and the
          supervisor conversation at the start is what sets the pace.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Common mistakes</h2>
        <ul className="mt-2 flex flex-col gap-2 text-muted-foreground">
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Applying to a university without contacting a supervisor first.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Sending the same generic proposal to every group.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Missing the scholarship deadline while waiting for the admission deadline.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Asking referees at the last minute.
          </li>
        </ul>

        <p className="mt-8 text-muted-foreground">
          Ready to start? Browse the current{' '}
          <Link href="/academic" className="font-medium text-primary underline underline-offset-2">
            PhD scholarships
          </Link>{' '}
          and find a supervisor in your field on the{' '}
          <Link href="/supervisors" className="font-medium text-primary underline underline-offset-2">
            Find a Supervisor
          </Link>{' '}
          page.
        </p>

        <MoreGuides currentSlug={guide.slug} />
      </article>
    </>
  )
}
