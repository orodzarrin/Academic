#!/usr/bin/env node
/**
 * Daily live refresh for the Academic site's direct listings.
 *
 * Re-checks every listing in data/jobs.json, data/phd-scholarships-direct.json
 * and data/academic-positions.json against its own official university posting
 * page — never an aggregator — and:
 *
 *   - prunes listings whose closing date has passed (Sydney date), and
 *   - prunes listings whose Apply page is gone (HTTP 404 / 410), and
 *   - keeps everything else, flagging pages it could not reach (403, bot
 *     protection, timeouts) in data/last-refresh.json as needsCheck instead
 *     of deleting them — a blocked fetch is not proof a posting closed.
 *
 * It does NOT add new postings: university career boards are mostly
 * JavaScript-rendered (Workday, PageUp, Varbi, ...), so new roles are still
 * collected by hand from the universities' own sites and added to the data
 * files. The script only keeps the existing list honest and live.
 *
 * Run with `pnpm refresh-academic`, or automatically every morning at 06:00
 * Australia/Sydney via .github/workflows/refresh-academic-daily.yml
 * (cron 19:00 UTC during daylight saving; 05:00 local in standard time).
 *
 * The workflow commits data/*.json + data/last-refresh.json when they change,
 * so the footer "Listings refreshed ..." line and the LIVE badge always show
 * the real last-refresh time.
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const FILES = ['data/jobs.json', 'data/phd-scholarships-direct.json', 'data/academic-positions.json']
const LAST_REFRESH_FILE = path.join(ROOT, 'data', 'last-refresh.json')

const FETCH_TIMEOUT_MS = 15_000
const FETCH_DELAY_MS = 250
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

// Hosts that are never a university's own posting page. A redirect landing
// here means the Apply link points at an aggregator, not the university.
const AGGREGATOR_HOSTS = /(jooble|careerjet|linkedin|indeed|glassdoor|adzuna|simplyhired|monster|ziprecruiter)/i

const sydneyDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Australia/Sydney',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const sydneyDateTime = new Intl.DateTimeFormat('en-AU', {
  timeZone: 'Australia/Sydney',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

function today() {
  return sydneyDate.format(new Date())
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function checkUrl(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml' },
    })
    return { status: res.status, finalUrl: res.url }
  } catch (error) {
    return { status: 0, finalUrl: url, error: error.name === 'AbortError' ? 'timeout' : String(error.cause ?? error) }
  } finally {
    clearTimeout(timer)
  }
}

async function main() {
  const now = new Date()
  const nowIso = now.toISOString()
  const checkedDate = today()
  const pruned = []
  const needsCheck = []
  let checked = 0
  let kept = 0

  for (const file of FILES) {
    const filePath = path.join(ROOT, file)
    const data = JSON.parse(await readFile(filePath, 'utf8'))
    const jobs = data.jobs ?? []
    const survivors = []

    for (const job of jobs) {
      checked++
      const label = `${job.id} (${job.title} — ${job.organisation})`

      // Closing date already past: the posting is over, whatever the page says.
      if (job.closingDate && job.closingDate < checkedDate) {
        pruned.push({ id: job.id, file, reason: `closing date ${job.closingDate} passed` })
        continue
      }

      if (!job.applyUrl) {
        needsCheck.push({ id: job.id, file, reason: 'no Apply URL', applyUrl: null })
        survivors.push(job)
        kept++
        continue
      }

      const { status, finalUrl, error } = await checkUrl(job.applyUrl)
      await sleep(FETCH_DELAY_MS)

      if (status === 404 || status === 410) {
        pruned.push({ id: job.id, file, reason: `posting gone (HTTP ${status})`, applyUrl: job.applyUrl })
        continue
      }
      if (status === 0 || status === 403 || status === 429 || status >= 500) {
        // Bot protection, rate limit or a transient failure: keep the listing
        // and flag it for a human look instead of deleting a live posting.
        needsCheck.push({
          id: job.id,
          file,
          reason: error ?? `HTTP ${status} — page could not be reached`,
          applyUrl: job.applyUrl,
        })
        survivors.push(job)
        kept++
        continue
      }
      if (finalUrl && AGGREGATOR_HOSTS.test(new URL(finalUrl).hostname)) {
        needsCheck.push({
          id: job.id,
          file,
          reason: `Apply link redirects to aggregator ${new URL(finalUrl).hostname}`,
          applyUrl: job.applyUrl,
        })
        survivors.push(job)
        kept++
        continue
      }

      survivors.push(job)
      kept++
    }

    data.jobs = survivors
    data.generatedAt = nowIso
    await writeFile(filePath, `${JSON.stringify(data, null, 1)}\n`, 'utf8')
    console.log(`${file}: ${jobs.length} checked, ${survivors.length} kept, ${jobs.length - survivors.length} pruned`)
  }

  const report = {
    refreshedAt: nowIso,
    refreshedAtSydney: sydneyDateTime.format(now),
    checked,
    kept,
    prunedCount: pruned.length,
    pruned,
    needsCheck,
  }
  await writeFile(LAST_REFRESH_FILE, `${JSON.stringify(report, null, 1)}\n`, 'utf8')

  console.log(`\nChecked ${checked}, kept ${kept}, pruned ${pruned.length}, needs manual check ${needsCheck.length}.`)
  for (const item of pruned) console.log(`  PRUNED ${item.id} — ${item.reason}`)
  for (const item of needsCheck) console.log(`  CHECK   ${item.id} — ${item.reason}`)
  console.log(`\nLast refresh written to data/last-refresh.json (${report.refreshedAtSydney} Sydney).`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
