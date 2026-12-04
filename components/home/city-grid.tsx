import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { CITIES } from '@/lib/taxonomy'

export function CityGrid({
  counts,
  positionsCounts = {},
  headingLevel = 'h2',
}: {
  /** Open PhD scholarships per city slug. */
  counts: Record<string, number>
  /** Open academic positions per city slug. */
  positionsCounts?: Record<string, number>
  headingLevel?: 'h2' | 'h1'
}) {
  const Heading = headingLevel
  return (
    <section aria-labelledby="browse-cities" className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">Browse by city</p>
        <Heading id="browse-cities" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Academic positions and PhD scholarships across Australia and the world
        </Heading>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((city) => {
            const phd = counts[city.slug] ?? 0
            const positions = positionsCounts[city.slug] ?? 0
            // The card's main link goes where this city actually has roles:
            // the PhD city page, or the filtered positions page when the
            // city only has academic positions (Berlin, Milan, ...).
            const mainHref =
              phd > 0
                ? `/cities/${city.slug}`
                : positions > 0
                  ? `/academic-positions?city=${city.slug}`
                  : undefined
            return (
              <li key={city.slug}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border bg-primary p-6 text-primary-foreground">
                  <div className="blueprint-grid absolute inset-0 opacity-60" aria-hidden="true" />
                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="font-mono text-xs tracking-wider text-accent uppercase">{city.region}</p>
                      {mainHref ? (
                        <h3 className="mt-1 text-xl font-semibold">
                          <Link href={mainHref} className="transition-colors hover:text-accent">
                            {city.name}
                          </Link>
                        </h3>
                      ) : (
                        <h3 className="mt-1 text-xl font-semibold">{city.name}</h3>
                      )}
                    </div>
                    <ArrowUpRight
                      className="size-5 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="relative mt-3 line-clamp-2 text-sm leading-relaxed text-white/70">
                    {city.description}
                  </p>
                  <div className="relative mt-5 flex flex-col gap-1.5 font-mono text-sm tabular-nums">
                    {phd > 0 && (
                      <Link href={`/cities/${city.slug}`} className="w-fit transition-colors hover:text-accent">
                        <span className="text-white">{phd}</span>{' '}
                        <span className="text-white/60">
                          {phd === 1 ? 'PhD scholarship' : 'PhD scholarships'}
                        </span>
                      </Link>
                    )}
                    {positions > 0 && (
                      <Link
                        href={`/academic-positions?city=${city.slug}`}
                        className="w-fit transition-colors hover:text-accent"
                      >
                        <span className="text-white">{positions}</span>{' '}
                        <span className="text-white/60">
                          {positions === 1 ? 'academic position' : 'academic positions'}
                        </span>
                      </Link>
                    )}
                    {phd === 0 && positions === 0 && <p className="text-white/60">No open roles</p>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
