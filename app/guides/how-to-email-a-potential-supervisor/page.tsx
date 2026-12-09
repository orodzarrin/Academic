import type { Metadata } from 'next'
import Link from 'next/link'
import { MoreGuides } from '@/components/guides/more-guides'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { GUIDES_PUBLISHED, getGuide } from '@/data/guides'
import { SITE_NAME, SITE_URL } from '@/lib/format'

const guide = getGuide('how-to-email-a-potential-supervisor')!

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
          { label: 'How to email a potential supervisor', href: `/guides/${guide.slug}` },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed sm:px-6 lg:px-8">
        <p className="text-muted-foreground">Published 9 December 2026 · {guide.minutes} min read</p>

        <p className="mt-4 text-muted-foreground">
          At most universities, a PhD application only moves forward once a supervisor has agreed
          to take you on. That agreement usually starts with one email. Professors receive many of
          these, and most are deleted in seconds — not because the sender is weak, but because the
          email says nothing specific. This guide is about writing the one that gets read.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Find the right person first</h2>
        <p className="mt-2 text-muted-foreground">
          Read the professor&apos;s recent papers — not just the titles, the abstracts — and check
          whether they are still active in the area. A supervisor who published on your topic five
          years ago and has moved on is the wrong recipient. Our{' '}
          <Link href="/supervisors" className="font-medium text-primary underline underline-offset-2">
            Find a Supervisor
          </Link>{' '}
          directory lists academics in structural and civil engineering with their research fields,
          so you can match your topic to a person before you write. One well-matched email beats
          ten generic ones.
        </p>

        <h2 className="mt-8 text-lg font-semibold">What the email needs to contain</h2>
        <p className="mt-2 text-muted-foreground">
          Five things, in this order: who you are (one line — your degree and university), why you
          are writing to this person specifically (one or two sentences about their work, naming a
          paper or project), what you want to research (two or three sentences, a question rather
          than a life story), what you bring (relevant experience or skills in one line), and what
          you are asking for (a short call, or their view on whether the idea fits the group).
          Attach your CV. Keep the whole email under about 250 words.
        </p>

        <h2 className="mt-8 text-lg font-semibold">The subject line</h2>
        <p className="mt-2 text-muted-foreground">
          The subject line is what gets the email opened. Name the topic and yourself:
          &ldquo;Prospective PhD student — seismic assessment of bridges&rdquo; works;
          &ldquo;PhD application&rdquo; and &ldquo;Request for supervision&rdquo; do not, because
          every other email in the inbox says the same thing.
        </p>

        <h2 className="mt-8 text-lg font-semibold">A structure you can copy</h2>
        <div className="mt-4 rounded-lg border bg-card p-5 text-muted-foreground">
          <p>Dear Professor [Last name],</p>
          <p className="mt-3">
            I am [name], a [degree] graduate from [university]. I am writing because your recent
            work on [specific paper or project] is closely related to the PhD topic I want to
            pursue.
          </p>
          <p className="mt-3">
            I would like to research [your question in one or two sentences], and I believe your
            group&apos;s work on [their method or finding] is the right setting for it. My
            background is in [relevant experience in one line].
          </p>
          <p className="mt-3">
            I have attached my CV. Would you have time for a short call to discuss whether this
            idea fits your group, and whether you have a funded opening?
          </p>
          <p className="mt-3">Kind regards,</p>
          <p>[Your name]</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Replace every bracket with something real. If you cannot fill in the bracket about their
          work, you have not read enough of it yet.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Funding: mention it honestly</h2>
        <p className="mt-2 text-muted-foreground">
          Say where you stand in one line: you hold a scholarship, you are applying for one, or
          you are looking for a funded position. Supervisors need to know this before they can say
          yes, and hiding it wastes both sides&apos; time. If you are replying to an advertised
          funded position, say so — and mention the advert. Many of the{' '}
          <Link href="/academic" className="font-medium text-primary underline underline-offset-2">
            PhD scholarships
          </Link>{' '}
          on this board name the supervisor in the listing, which makes the email even simpler.
        </p>

        <h2 className="mt-8 text-lg font-semibold">When to follow up</h2>
        <p className="mt-2 text-muted-foreground">
          If there is no reply after ten to fourteen days, send one short follow-up — the same
          thread, two or three sentences, restating the question. Professors miss emails; one
          polite follow-up is normal and expected. After a second silence, move on to the next
          person on your list rather than sending a third.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Mistakes to avoid</h2>
        <ul className="mt-2 flex flex-col gap-2 text-muted-foreground">
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Mass emails where only the professor&apos;s name changes — supervisors compare notes
            and can tell.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Long emails: life story, full proposal and transcripts in the first message. Send the
            CV; keep the proposal for later.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Flattery with no specifics — &ldquo;I admire your work&rdquo; without naming any of it.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Writing to a professor whose group does not work in your area at all.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Forgetting the attachment, or attaching a CV with a different professor&apos;s name in
            it.
          </li>
        </ul>

        <p className="mt-8 text-muted-foreground">
          Start by finding the right person on the{' '}
          <Link href="/supervisors" className="font-medium text-primary underline underline-offset-2">
            Find a Supervisor
          </Link>{' '}
          page, then read our guide on{' '}
          <Link
            href="/guides/how-to-apply-for-a-phd"
            className="font-medium text-primary underline underline-offset-2"
          >
            how to apply for a PhD
          </Link>{' '}
          for the steps that come after the reply.
        </p>

        <MoreGuides currentSlug={guide.slug} />
      </article>
    </>
  )
}
