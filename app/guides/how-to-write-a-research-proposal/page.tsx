import type { Metadata } from 'next'
import Link from 'next/link'
import { MoreGuides } from '@/components/guides/more-guides'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { GUIDES_PUBLISHED, getGuide } from '@/data/guides'
import { SITE_NAME, SITE_URL } from '@/lib/format'

const guide = getGuide('how-to-write-a-research-proposal')!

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
          { label: 'How to write a research proposal', href: `/guides/${guide.slug}` },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed sm:px-6 lg:px-8">
        <p className="text-muted-foreground">Published 9 December 2026 · {guide.minutes} min read</p>

        <p className="mt-4 text-muted-foreground">
          The research proposal is the document that decides most PhD applications. Grades and
          references say what you have done; the proposal says how you think. A good proposal does
          not need a breakthrough idea — it needs a clear question, a reason the question matters,
          and a credible plan for answering it. This guide walks through each section.
        </p>

        <h2 className="mt-8 text-lg font-semibold">What the committee is looking for</h2>
        <p className="mt-2 text-muted-foreground">
          Three things: that the question is worth answering, that you understand what is already
          known, and that the work is doable in three to four years with the group&apos;s resources.
          A proposal that fails on any one of the three is rejected, however well written the rest
          is. Write for a reader who knows the field but not your specific topic — clear and
          specific beats impressive and vague.
        </p>

        <h2 className="mt-8 text-lg font-semibold">How long should it be?</h2>
        <p className="mt-2 text-muted-foreground">
          Follow the university&apos;s limit when one is stated — commonly 1,000 to 3,000 words.
          With no stated limit, aim for roughly 1,500 to 2,500 words plus references. Shorter
          usually means the plan is not thought through; longer usually means the question is not
          focused enough.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Section by section</h2>

        <h3 className="mt-6 text-base font-semibold">Title and summary</h3>
        <p className="mt-2 text-muted-foreground">
          A plain title that names the topic and the approach — for example, &ldquo;Seismic
          assessment of ageing reinforced concrete bridges using vibration monitoring&rdquo; — and a
          short paragraph summarising the problem, the question and the method. Many readers decide
          in this paragraph whether to keep reading.
        </p>

        <h3 className="mt-6 text-base font-semibold">Background and literature review</h3>
        <p className="mt-2 text-muted-foreground">
          Show what is already known and where the gap is. Cite the key papers, including recent
          work from the group you are applying to, and explain exactly what is missing — a method
          that has not been tried on this material, a loading case that has not been covered, a
          model that has not been validated. The gap is the justification for the whole PhD, so
          state it in one sentence.
        </p>

        <h3 className="mt-6 text-base font-semibold">Research question and aims</h3>
        <p className="mt-2 text-muted-foreground">
          One main question, then two to four aims that break it into answerable pieces. Each aim
          should be specific enough that you could tell whether it succeeded. Avoid aims that are
          really just activities (&ldquo;review the literature&rdquo;) and aims that would each
          need a PhD of their own.
        </p>

        <h3 className="mt-6 text-base font-semibold">Methodology</h3>
        <p className="mt-2 text-muted-foreground">
          How you will answer the question: experiments, field measurements, numerical modelling,
          or a combination. Name the methods, the data you will need, and how you will analyse it.
          Mention the facilities or software the group already has where relevant — it shows the
          work is feasible there, not just in theory. Be honest about limitations and how you
          would handle them.
        </p>

        <h3 className="mt-6 text-base font-semibold">Significance and expected outcomes</h3>
        <p className="mt-2 text-muted-foreground">
          Why the answer matters: a safer design method, a cheaper assessment procedure, a model
          engineers can actually use. Keep this grounded — one or two concrete contributions beat a
          paragraph of grand claims.
        </p>

        <h3 className="mt-6 text-base font-semibold">Timeline</h3>
        <p className="mt-2 text-muted-foreground">
          A simple plan by year or by semester: literature and method development, experiments or
          modelling, validation, writing. Reviewers check that the plan fits the length of the PhD
          and that writing time is in it — a plan with no writing time is a plan that will slip.
        </p>

        <h3 className="mt-6 text-base font-semibold">References</h3>
        <p className="mt-2 text-muted-foreground">
          Cite the papers you actually rely on, in a consistent style. A reference list of
          well-chosen recent papers says more about your preparation than a long list of
          barely-read ones.
        </p>

        <h2 className="mt-8 text-lg font-semibold">Common mistakes</h2>
        <ul className="mt-2 flex flex-col gap-2 text-muted-foreground">
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            A question so broad it could fill five PhDs — narrow it until one thesis can answer it.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            No gap in the literature: if everything is already known, there is no PhD.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            A method section that names tools but never says what will be measured or computed.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            The same proposal sent to every university, with no mention of the group&apos;s own work.
          </li>
          <li className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Promising results instead of a plan — a proposal is judged on the question and the
            method, not on results you do not have yet.
          </li>
        </ul>

        <h2 className="mt-8 text-lg font-semibold">Before you submit</h2>
        <p className="mt-2 text-muted-foreground">
          Read it aloud once: if a sentence is hard to say, it is hard to read. Ask someone
          outside your topic to read the summary — if they cannot repeat back the question, the
          question is not clear enough. And send a draft to the supervisor you hope to work with
          before the formal application; their feedback is the best signal of whether the proposal
          fits the group. Our guide on{' '}
          <Link
            href="/guides/how-to-email-a-potential-supervisor"
            className="font-medium text-primary underline underline-offset-2"
          >
            how to email a potential supervisor
          </Link>{' '}
          covers that first contact, and the{' '}
          <Link
            href="/guides/how-to-apply-for-a-phd"
            className="font-medium text-primary underline underline-offset-2"
          >
            PhD application guide
          </Link>{' '}
          puts the proposal in the context of the whole application.
        </p>

        <p className="mt-8 text-muted-foreground">
          Looking for a funded topic? Browse the current{' '}
          <Link href="/academic" className="font-medium text-primary underline underline-offset-2">
            PhD scholarships
          </Link>{' '}
          — many list the research topic and the supervisor in the advert itself.
        </p>

        <MoreGuides currentSlug={guide.slug} />
      </article>
    </>
  )
}
