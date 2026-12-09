import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { GUIDES } from '@/data/guides'

/** Bottom-of-article nav: the other guides, so a reader keeps going. */
export function MoreGuides({ currentSlug }: { currentSlug: string }) {
  const others = GUIDES.filter((guide) => guide.slug !== currentSlug)
  return (
    <section aria-labelledby="more-guides" className="mt-14 border-t pt-10">
      <h2 id="more-guides" className="flex items-center gap-2 text-lg font-semibold">
        <BookOpen className="size-5 text-muted-foreground" aria-hidden="true" />
        More guides
      </h2>
      <ul className="mt-4 flex flex-col gap-3">
        {others.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="group flex items-start justify-between gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-primary/40"
            >
              <span>
                <span className="font-medium group-hover:text-primary">{guide.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{guide.description}</span>
              </span>
              <ArrowRight
                className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
