import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JobsListing } from '@/components/jobs/jobs-listing'
import { PageHeader } from '@/components/page-header'
import { hasActiveFilters, isKnownCity, isKnownCountry, isKnownRole, parseFilters } from '@/lib/jobs'

type SearchParams = Promise<Record<string, string | string[] | undefined>>

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<Metadata> {
  const filters = parseFilters(await searchParams)

  const copy =
    filters.roleType === 'position'
      ? {
          title: 'Search Academic Positions in Australia',
          description:
            'Search university positions from postdoc to professor — lecturers, research fellows and heads of school. Filter by country, university, city and discipline.',
        }
      : filters.roleType === 'all'
        ? {
            title: 'Search Academic Jobs in Australia',
            description:
              'Search academic positions and PhD scholarships in structural engineering. Filter by role type, country, university, city and discipline.',
          }
        : {
            title: 'Search PhD Scholarships in Australia',
            description:
              'Search every PhD scholarship in structural engineering. Filter by city, state, salary, visa sponsorship, remote, hybrid and full-time roles.',
          }

  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: '/jobs' },
    // Filtered permutations are duplicates of /jobs: crawlable, never indexed.
    robots: hasActiveFilters(filters)
      ? { index: false, follow: true }
      : { index: true, follow: true },
  }
}

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const filters = parseFilters(await searchParams)

  if (!isKnownRole(filters.role) || !isKnownCountry(filters.country) || !isKnownCity(filters.city)) notFound()

  const copy =
    filters.roleType === 'position'
      ? {
          eyebrow: 'Academic Position',
          title: 'Search academic positions',
          description:
            'University positions from postdoc to professor — lecturers, research fellows and heads of school. Refine by country, university, city and discipline.',
        }
      : filters.roleType === 'all'
        ? {
            eyebrow: 'All jobs',
            title: 'Search academic jobs',
            description:
              'Academic positions and PhD scholarships in structural engineering. Refine by role type, country, university, city and discipline.',
          }
        : {
            eyebrow: 'All jobs',
            title: 'Search PhD scholarships',
            description:
              'PhD scholarships across Australia and beyond. Refine by city, state, salary, visa sponsorship and work arrangement.',
          }

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        breadcrumbs={[{ label: 'All jobs', href: '/jobs' }]}
      />
      <JobsListing action="/jobs" filters={filters} />
    </>
  )
}
