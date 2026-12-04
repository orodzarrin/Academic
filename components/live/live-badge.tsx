'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * The live indicator from the reference design: a blinking red dot beside
 * "LIVE ACADEMIC CAREERS", signalling the board refreshes constantly as new
 * positions arrive. The board itself refreshes every morning
 * (scripts/refresh-academic.mjs); the badge marks the feed as live.
 *
 * Clicking the badge shows the real last-refresh time, read from
 * data/last-refresh.json — the same timestamp the footer prints — so the
 * badge honestly says when the listings were last checked live.
 */
export function LiveBadge({
  className,
  updatedAt,
}: {
  className?: string
  updatedAt?: string | null
}) {
  const [open, setOpen] = useState(false)
  const label = updatedAt
    ? new Intl.DateTimeFormat('en-AU', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'Australia/Sydney',
      }).format(new Date(updatedAt))
    : null
  const title = label
    ? `Listings last refreshed live: ${label} (Sydney) — click for details`
    : 'Live academic careers'

  return (
    <span className={cn('relative inline-flex items-center gap-2', className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        title={title}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full"
      >
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2 rounded-full bg-red-500 live-dot-blink" />
        </span>
        <span>LIVE ACADEMIC CAREERS</span>
      </button>
      {open && label && (
        <span
          role="status"
          className="absolute top-full left-0 z-10 mt-2 rounded-md border bg-card px-3 py-2 text-xs font-normal whitespace-nowrap text-foreground normal-case shadow-lg"
        >
          Listings last refreshed live: {label} (Sydney)
        </span>
      )}
    </span>
  )
}
