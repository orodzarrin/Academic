import type { Metadata } from 'next'
import Link from 'next/link'
import { MoreGuides } from '@/components/guides/more-guides'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { GUIDES_PUBLISHED, getGuide } from '@/data/guides'
import { SITE_NAME, SITE_URL } from '@/lib/format'

const guide = getGuide('how-to-find-phd-scholarships')!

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
        eyebrow="Guides · Funding"
        title={guide.title}
        description={guide.description}
        breadcrumbs={[
          { label: 'Guides', href: '/guides' },
          { label: 'How to find PhD scholarships', href: `/guides/${guide.slug}` },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed sm:px-6 lg:px-8">
        <p className="text-muted-foreground">Published 9 December 2026 · {guide.minutes} min read</p>

        <p className="mt-4 text-muted-foreground">
          Funding is usually the hardest part of starting a PhD — harder than the application
          itself. The good news is that most PhD positions in engineering come with funding
          attached; the trick is knowing where it comes from, what it covers, and when to apply.
          This guide covers the main sources and how to search them.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Where scholarships come from</h2>
        <p className="mt-2 text-muted-foreground">
          There are four main sources. <strong className="font-semibold text-foreground">University
          scholarships</strong> are awarded by the university itself, often alongside admission.
          <strong className="font-semibold text-foreground"> Government schemes</strong> fund
          domestic and sometimes international students — the names and rules differ by country.
          <strong className="font-semibold text-foreground"> Research project funding</strong> is
          the most common route in engineering: a supervisor wins a grant for a specific project
          and advertises a funded PhD position on it. And{' '}
          <strong className="font-semibold text-foreground">industry and external funders</strong>{' '}
          — companies, foundations and charities — fund PhDs on topics they care about. The
          project-funded positions are the easiest to find, because they are advertised as jobs:
          browse the current{' '}
          <Link href="/academic" className="font-medium text-primary underline underline-offset-2">
            PhD scholarships
          </Link>{' '}
          on this board and the funding is stated on each listing.
        </p>

        <h2 className="mt-8 text-lg font-semibold">What &ldquo;fully funded&rdquo; actually covers</h2>
        <p className="mt-2 text-muted-foreground">
          A fully funded PhD normally covers two things: tuition fees, and a living stipend paid
          regularly through the PhD. Some scholarships also add a relocation allowance or research
          travel money, but those are extras, not the norm. Read the listing carefully: a
          scholarship that covers tuition only still leaves living costs to you, and a stipend-only
          award still leaves tuition to pay. Stipend rates vary a lot by country and university, so
          compare the figure on the listing with the cost of living in that city before you decide
          — the{' '}
          <Link href="/cities" className="font-medium text-primary underline underline-offset-2">
            Browse by City
          </Link>{' '}
          pages show where openings are, which helps with that comparison.
        </p>

        <h2 className="mt-8 text-lg font-semibold">How to search</h2>
        <p className="mt-2 text-muted-foreground">
          Search by topic first, not by scholarship name. The fastest route is to look for funded
          positions in your field — each one already has its funding sorted. For open scholarships
          (where you bring your own topic), check the scholarship pages of the universities you are
          interested in, and the government funding pages of the country you want to study in. The{' '}
          <Link href="/universities" className="font-medium text-primary underline underline-offset-2">
            Universities Worldwide
          </Link>{' '}
          pages link to the universities themselves, which is where their scholarship pages live.
          Set up alerts where the site offers them so new funded positions reach you instead of
          you having to keep checking.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Eligibility and deadlines</h2>
        <p className="mt-2 text-muted-foreground">
          Scholarships have rules that admission alone does not: nationality or residency
          requirements, a minimum grade in your previous degree, a deadline that is often months
          earlier than the admission deadline, and sometimes an age or time-since-graduation limit.
          Check eligibility before spending days on the application. Keep a simple list of deadlines
          — scholarship rounds usually run once or twice a year, and a missed round means waiting
          months for the next one.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Applying for a scholarship</h2>
        <p className="mt-2 text-muted-foreground">
          The documents overlap heavily with the PhD application: CV, transcripts, research
          proposal, references. Two things matter most for scholarships specifically. First, the
          proposal — selection panels read it for a clear question and a feasible plan, which is
          why our guide on{' '}
          <Link
            href="/guides/how-to-write-a-research-proposal"
            className="font-medium text-primary underline underline-offset-2"
          >
            how to write a research proposal
          </Link>{' '}
          applies here too. Second, fit: a scholarship for sustainable infrastructure goes to the
          applicant whose proposal is about sustainable infrastructure, not to the strongest
          applicant in general. Tailor each application to the funder&apos;s topic.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Tips that save time</h2>
        <ul className="mt-2 flex flex-col gap-2 text-muted-foreground">
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Apply to several scholarships, not one — most applicants need more than one attempt.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Funded positions advertised by a supervisor are the quickest route: the money is
            already there.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Ask the supervisor whether the funding is confirmed before you apply — some adverts
            are posted while funding is still pending.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Never pay anyone who promises to find you a scholarship. Real scholarships are free to
            apply for.
          </li>
        </ul>

        <p className="mt-8 text-muted-foreground">
          Start with the funded openings: browse the current{' '}
          <Link href="/academic" className="font-medium text-primary underline underline-offset-2">
            PhD scholarships
          </Link>{' '}
          and read the funding terms on each listing before you apply.
        </p>

        <MoreGuides currentSlug={guide.slug} />
      </article>
    </>
  )
}
