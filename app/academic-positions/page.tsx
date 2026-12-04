import type { Metadata } from 'next'
import { JobsListing } from '@/components/jobs/jobs-listing'
import { PageHeader } from '@/components/page-header'
import { getAcademicPositions } from '@/lib/academic-positions'
import { formatDate } from '@/lib/format'
import { parseFilters } from '@/lib/jobs'

export const metadata: Metadata = {
  title: 'Academic Positions in Structural Engineering Australia',
  description:
    'University positions from postdoc to professor — lecturers, research fellows and heads of school at Australian universities.',
  alternates: { canonical: '/academic-positions' },
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>

/**
 * Academic Position is its own separate section on this site — not part of the
 * PhD Scholarship listings. The cards link out to the original posting
 * (Jooble / the university careers page) because these roles have no detail
 * page on this site; the PhD listings in data/jobs.json are untouched.
 *
 * The page uses the same listing + filters as the PhD side (JobsListing),
 * locked to the Academic Position role type, so visitors can narrow by
 * country, university, city and civil specialism (field/discipline) exactly
 * like on the PhD listings. The university options come from the positions
 * data itself.
 */
export default async function AcademicPositionsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const filters = parseFilters(await searchParams, 'position')
  const positions = await getAcademicPositions()
  const universities = [...new Map(positions.map((job) => [job.organisation, job.country ?? ''])).entries()]
    .map(([name, country]) => ({ name, country }))
    .sort((a, b) => a.name.localeCompare(b.name))
  // The cards follow the site's standard design (posted date, no closing date),
  // so the shared deadline is stated once here instead of on every card.
  const closingDates = [...new Set(positions.map((job) => job.closingDate).filter(Boolean))]
  const sharedClosingDate = closingDates.length === 1 ? closingDates[0] : undefined

  return (
    <>
      <PageHeader
        eyebrow="Academic Position"
        title="Academic positions"
        description="University positions from postdoc to professor — lecturers, research fellows and heads of school at Australian universities. Teaching and research roles, no industry jobs."
        breadcrumbs={[{ label: 'Academic Position', href: '/academic-positions' }]}
      />

      {sharedClosingDate && (
        <p className="mx-auto max-w-7xl px-4 pt-8 text-sm text-muted-foreground sm:px-6 lg:px-8">
          Applications close <time dateTime={sharedClosingDate}>{formatDate(sharedClosingDate)}</time>.
        </p>
      )}

      {positions.length === 0 ? (
        <p className="mx-auto max-w-7xl px-4 py-14 text-muted-foreground sm:px-6 lg:px-8">
          No academic positions are open right now. Check back soon — new university roles are added as they are advertised.
        </p>
      ) : (
        <JobsListing
          action="/academic-positions"
          filters={{ ...filters, roleType: 'position' }}
          universities={universities}
          lockSector
        />
      )}
    </>
  )
}
