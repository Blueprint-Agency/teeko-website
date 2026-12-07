# SEO playbook: Teeko

This client's facts, overrides and open gaps against the agency playbook,
`docs/seo-playbook.md`. That file is a managed copy: don't edit it here. This one belongs to this
repo: edit it here, and the installer never overwrites it.

Precedence: the law and the client's written instructions come first, then this file and the
repo's own rule docs, then the playbook.

Last checked: 2026-12-07

## Client facts

| | |
|---|---|
| Site | teeko.ai |
| Languages | English, Bahasa Malaysia and Chinese: every piece is three URLs (client decision, 2026-10-03) |
| Conversion | Book bus or taxi transport at ttklia.com, linked through `TTKLIA_URL` (`fe/src/lib/business.ts`). Secondary: travel SIM booking, restaurant reservation, account creation |
| Who stands behind the content | Not yet named: socials and people are not supplied (OPEN-ITEMS #11) |
| Regulator and banned claims | No regulator. No promissory or unverifiable claims ("#1", "cheapest", "best in Malaysia", "official partner"); the guard's regex list is the source. "Halal" only when JAKIM or the place's own certificate confirms it |
| AI training crawlers | No decision recorded. The live robots.txt on 2026-12-07 allows everything (`User-Agent: *`). Record the decision here |
| Schedule file | `docs/content-schedule.md`. Blog posts live in the admin panel, so this file is the only source |

## Where this repo's detailed rules live

- `AGENTS.md`: the client, conversion, content programme and non-negotiables.
- `be/content/blog/README.md`: the two checks on every scheduled piece.
- `PRODUCT.md`: what exists, and what must never be invented.
- `OPEN-ITEMS.md`: everything blocked on the client.
- `fe/tests/guards.test.ts`: the non-negotiables, enforced in `npm test` before every build.

## Overrides

- **No invented content.** Restaurant details, prices, ratings and hours come from the database.
  A place not in the database may be named in prose only by linking its public listing, with no
  ratings or review counts (user decision, 2026-11-05).

## Open gaps against the playbook

Checked against `origin/main` on 2026-12-07. This repo is furthest from the playbook on
structured data and entity.

- **No JSON-LD at all.** Add `Organization` and `WebSite` on the homepage, `BlogPosting` with an
  author and `publisher` on posts, and `BreadcrumbList` (playbook section 8).
- **The brand string is unresolved**: "Teeko", "Teeko AI" and "Teeko Advisor" are all in use
  (OPEN-ITEMS #4). Playbook section 9 needs one canonical string before the schema and
  directories can be consistent.
- **No named author** for blog posts (OPEN-ITEMS #11).
- `fe/src/app/robots.ts` doesn't name the AI retrieval agents in their own allow group. They are
  allowed through `*` today, so this is a Should.
- Confirm, outside the repo: the GA4 key event for the ttklia.com outbound click, the GA4 AI
  assistants channel group, Bing Webmaster Tools with IndexNow, and the monthly AI prompt log.
