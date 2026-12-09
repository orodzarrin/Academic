import { Building2, CalendarClock, CalendarDays, Clock, Laptop, MapPin, Plane, Wallet } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ApplyButton } from '@/components/jobs/apply-button'
import { JsonLd } from '@/components/json-ld'
import { JobCard, SectorBadge } from '@/components/jobs/job-card'
import { PageHeader } from '@/components/page-header'
import {
  EMPLOYMENT_TYPE_LABEL,
  formatDate,
  formatSalary,
  SITE_URL,
  SOURCE_ATTRIBUTION,
  WORK_ARRANGEMENT_LABEL,
} from '@/lib/format'
import { getAllJobSlugs, getJobBySlug, getRelatedJobs, IS_DEMO_DATA } from '@/lib/jobs'
import { getCity, getRole } from '@/lib/taxonomy'
import { POSITION_ROLE_SLUGS } from '@/lib/academic-positions'
import type { Job } from '@/lib/types'
import { getUniversityUrl } from '@/lib/university-links'

type Params = Promise<{ slug: string }>

export async function generateStaticParams() {
  return (await getAllJobSlugs()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const job = await getJobBySlug((await params).slug)
  if (!job) return {}
  // Aggregated ads sometimes never name the employer; the title then leads with
  // the location instead of a placeholder.
  const title = `${job.title} — ${[job.organisation, job.location].filter(Boolean).join(', ')}`
  return {
    title,
    description: job.summary,
    alternates: { canonical: `/jobs/${job.slug}` },
    openGraph: { title, description: job.summary, type: 'article' },
  }
}

/**
 * ISO 3166-1 alpha-2 codes for the countries listings come from. Google asks
 * for the code on JobPosting addresses; a country the map does not know falls
 * back to its name rather than to a wrong code.
 */
const COUNTRY_CODES: Record<string, string> = {
  Australia: 'AU',
  Austria: 'AT',
  Belgium: 'BE',
  Canada: 'CA',
  China: 'CN',
  Denmark: 'DK',
  Finland: 'FI',
  France: 'FR',
  Germany: 'DE',
  'Hong Kong': 'HK',
  India: 'IN',
  Ireland: 'IE',
  Italy: 'IT',
  Japan: 'JP',
  Netherlands: 'NL',
  'New Zealand': 'NZ',
  Norway: 'NO',
  Oman: 'OM',
  Portugal: 'PT',
  'Saudi Arabia': 'SA',
  Singapore: 'SG',
  'South Korea': 'KR',
  Spain: 'ES',
  Sweden: 'SE',
  Switzerland: 'CH',
  'United Arab Emirates': 'AE',
  'United Kingdom': 'GB',
  'United States': 'US',
}

/**
 * Only real vacancies are marked up. Demo listings carry invented details, and
 * publishing JobPosting markup for them is what search engines treat as spam.
 */
function jobPostingJsonLd(job: Job) {
  if (job.source === 'demo') return null
  // Google requires hiringOrganization on a JobPosting, so an ad that does not
  // name its employer is better left unmarked than marked up with a stand-in.
  if (!job.organisation) return null

  const city = getCity(job.city)?.name ?? job.location.split(',')[0].trim()
  const hasSalary = Boolean(job.salaryMin || job.salaryMax)
  // Legacy records without a country are Australian; the address country is
  // the job's own country, never a hard-coded one.
  const countryName = job.country ?? 'Australia'
  const countryCode = COUNTRY_CODES[countryName] ?? countryName

  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: `<p>${job.description.replace(/\n+/g, ' ')}</p>`,
    identifier: { '@type': 'PropertyValue', name: job.organisation, value: job.id },
    datePosted: job.postedAt,
    // Date only: the closing date carries no timezone, and inventing one
    // (e.g. a Sydney offset for a German job) would be wrong.
    ...(job.closingDate ? { validThrough: job.closingDate } : {}),
    employmentType:
      job.employmentType === 'full-time'
        ? 'FULL_TIME'
        : job.employmentType === 'part-time'
          ? 'PART_TIME'
          : job.employmentType === 'contract'
            ? 'CONTRACTOR'
            : 'OTHER',
    hiringOrganization: { '@type': 'Organization', name: job.organisation },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: city,
        addressRegion: job.state,
        addressCountry: countryCode,
      },
    },
    ...(job.workArrangement === 'remote' && {
      jobLocationType: 'TELECOMMUTE',
      applicantLocationRequirements: { '@type': 'Country', name: countryName },
    }),
    ...(hasSalary && {
      baseSalary: {
        '@type': 'MonetaryAmount',
        currency: job.salaryCurrency ?? 'AUD',
        value: {
          '@type': 'QuantitativeValue',
          ...(job.salaryMin ? { minValue: job.salaryMin } : {}),
          ...(job.salaryMax ? { maxValue: job.salaryMax } : {}),
          unitText: 'YEAR',
        },
      },
    }),
    directApply: false,
    url: `${SITE_URL}/jobs/${job.slug}`,
  }
}

export default async function JobPage({ params }: { params: Params }) {
  const job = await getJobBySlug((await params).slug)
  if (!job) notFound()
  const related = await getRelatedJobs(job)
  const role = getRole(job.roleSlug)
  // Staff roles are academic positions, not PhD scholarships — the eyebrow
  // (from getRole) already says so, and the breadcrumb should point at the
  // positions page instead of the PhD page.
  const isPosition = POSITION_ROLE_SLUGS.includes(job.roleSlug)
  const sectorLabel = isPosition ? 'Academic Position' : 'PhD Scholarship'
  const sectorHref = isPosition ? '/academic-positions' : `/${job.sector}`
  const jsonLd = IS_DEMO_DATA ? null : jobPostingJsonLd(job)
  const attribution = job.source ? SOURCE_ATTRIBUTION[job.source] : undefined

  const salary = formatSalary(job)

  const facts = [
    // Only facts the ad states are listed: no "Not advertised" filler.
    ...(salary ? [{ icon: Wallet, label: 'Salary', value: salary }] : []),
    { icon: MapPin, label: 'Location', value: job.location },
    { icon: Clock, label: 'Employment', value: EMPLOYMENT_TYPE_LABEL[job.employmentType] },
    { icon: Laptop, label: 'Work arrangement', value: WORK_ARRANGEMENT_LABEL[job.workArrangement] },
    // Only stated sponsorship is listed. Most employers say nothing either way,
    // and a "not mentioned" row reads as doubt the ad never expressed.
    ...(job.visaSponsorship
      ? [{ icon: Plane, label: 'Visa sponsorship', value: 'Available' }]
      : []),
    { icon: CalendarDays, label: 'Posted', value: formatDate(job.postedAt) },
    ...(job.closingDate
      ? [{ icon: CalendarClock, label: 'Closing date', value: formatDate(job.closingDate) }]
      : [{ icon: CalendarClock, label: 'Closing date', value: 'Open until filled' }]),
  ]

  return (
    <>
      {jsonLd && <JsonLd data={jsonLd} />}
      <PageHeader
        eyebrow={role?.name ?? sectorLabel}
        title={job.title}
        description={job.summary}
        breadcrumbs={[
          { label: sectorLabel, href: sectorHref },
          { label: job.title, href: `/jobs/${job.slug}` },
        ]}
      >
        {job.organisation &&
          (() => {
            const universityUrl = getUniversityUrl(job.organisation, job.applyUrl)
            return (
              <p className="mt-5 flex items-center gap-2 text-white/90">
                <Building2 className="size-4" aria-hidden="true" />
                {universityUrl ? (
                  <a
                    href={universityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/50 underline-offset-2 hover:text-white"
                  >
                    {job.organisation}
                  </a>
                ) : (
                  job.organisation
                )}
                {job.department && <span className="text-white/75">· {job.department}</span>}
              </p>
            )
          })()}
      </PageHeader>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <article className="min-w-0">
          <section aria-labelledby="about-role">
            <h2 id="about-role" className="text-xl font-semibold">
              About the role
            </h2>
            <p className="mt-3 leading-relaxed whitespace-pre-line text-muted-foreground">
              {job.description}
            </p>
          </section>

          {job.responsibilities.length > 0 && (
            <section aria-labelledby="responsibilities" className="mt-10">
              <h2 id="responsibilities" className="text-xl font-semibold">
                Key responsibilities
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {job.requirements.length > 0 && (
            <section aria-labelledby="requirements" className="mt-10">
              <h2 id="requirements" className="text-xl font-semibold">
                Selection criteria
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {job.requirements.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {job.tags.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Skills and keywords">
              {job.tags.map((tag) => (
                <li key={tag} className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border bg-card p-6">
            <SectorBadge sector={job.sector} />
            <dl className="mt-5 flex flex-col divide-y">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-start gap-3 py-3 first:pt-0">
                  <fact.icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            {IS_DEMO_DATA ? (
              <p className="mt-4 rounded-md border border-dashed px-3 py-2.5 text-center text-xs text-muted-foreground">
                Demo listing — no application link.
              </p>
            ) : (
              <ApplyButton slug={job.slug} href={job.applyUrl} />
            )}
            {attribution && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Listing sourced from{' '}
                <a
                  href={attribution.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="underline hover:text-foreground"
                >
                  {attribution.label}
                </a>
              </p>
            )}
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-jobs" className="border-t bg-muted/50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="related-jobs" className="text-xl font-semibold">
              Similar {job.sector} jobs
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <JobCard job={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
