/**
 * Guides: practical how-to articles for PhD applicants. They exist to bring
 * search traffic to the board — someone Googling "how to apply for a PhD"
 * lands on a guide, then on the listings. Content is general advice, never
 * claims about a specific university, scholarship amount or deadline: those
 * facts live on the listings themselves.
 */
export interface Guide {
  slug: string
  title: string
  description: string
  /** Rough reading time, so the index can say "8 min read". */
  minutes: number
}

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-apply-for-a-phd',
    title: 'How to Apply for a PhD in Civil Engineering',
    description:
      'A step-by-step guide to applying for a PhD in structural and civil engineering: choosing a topic, finding a supervisor, funding, documents and timelines.',
    minutes: 8,
  },
  {
    slug: 'how-to-write-a-research-proposal',
    title: 'How to Write a Research Proposal for a PhD',
    description:
      'What a PhD research proposal needs to cover, how to structure it, and the mistakes that get proposals rejected — with a section-by-section outline.',
    minutes: 7,
  },
  {
    slug: 'how-to-find-phd-scholarships',
    title: 'How to Find PhD Scholarships in Civil Engineering',
    description:
      'Where PhD scholarships come from, what "fully funded" actually covers, and how to search, compare and apply before the deadlines pass.',
    minutes: 6,
  },
  {
    slug: 'how-to-email-a-potential-supervisor',
    title: 'How to Email a Potential PhD Supervisor',
    description:
      'How to write a short, specific email to a professor you want to work with — what to include, what to leave out, and when to follow up.',
    minutes: 5,
  },
]

export function getGuide(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug)
}

/** The date the guides were first published (used in Article markup). */
export const GUIDES_PUBLISHED = '2026-12-09'
