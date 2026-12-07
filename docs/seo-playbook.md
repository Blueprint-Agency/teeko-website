---
playbook: seo-aeo-geo
version: 1.0.0
updated: 2026-12-07
reverify-by: 2027-03-07
---

# SEO, AEO and GEO playbook

The agency's baseline for every client site: what a page has to do to rank in Google, to be the
answer an AI summary quotes, and to be the business an AI assistant names.

This file is installed into every client repo as `docs/seo-playbook.md` by the SEO client
tracker (`npm run playbook:install`). **Don't edit an installed copy:** it is replaced on the next
install. Change the source, `playbook/seo-aeo-geo-playbook.md` in `seo-client-tracker`, and
reinstall. Each client's own facts, overrides and open gaps live beside it in
`docs/seo-playbook.local.md`, which is edited in the client repo and never overwritten.

It was put together from the three strongest client repos (Kaiteki's `docs/02` guidelines and
blog authoring contract, Chye's December 2026 SEO/GEO/AEO plan, Persistence's content-builder
skill) and checked against Google's own guidance as it stood in December 2026. Sources are at
the end.

## 0. How to use it

- **Read it before** writing, refreshing or restructuring a page, and before adding a page type.
- **Precedence, highest first:**
  1. The law and the client's regulator (for clinics: MAB, MMC and the Medicines (Advertisement
     and Sale) Act).
  2. The client's written instructions.
  3. `docs/seo-playbook.local.md` and the repo's own rule docs.
  4. This playbook.

  A repo rule that is stricter than this playbook wins. Where the repo says nothing, this
  playbook applies.
- **Must** means don't ship without it. **Should** is the default: skip it only with a reason in
  the PR or commit message.
- If a rule here is wrong, fix it at the source and reinstall. Don't fork it in one repo; record
  a client-specific exception under Overrides in the local file instead.

## 1. One job, three surfaces

- **SEO** gets the page ranking in Google's blue links.
- **AEO** (answer engine optimisation) gets the page used as the answer in AI Overviews, AI Mode
  and featured snippets.
- **GEO** (generative engine optimisation) gets the client named and linked in ChatGPT, Gemini,
  Perplexity and Copilot answers.

These are one job, not three:

- Google's AI features are built on its core ranking systems. Google's own guide (May 2026)
  says normal SEO practice applies and no special "AI optimisation" is needed.
- ChatGPT search and Copilot lean on Bing's index.
- AI answers draw mostly on pages that already rank.

So: **rank first, write so the page is the one worth quoting, and make the client a business the
rest of the web vouches for.** Then measure enquiries, not just clicks, because an AI answer often
takes the click on informational searches whatever you do.

## 2. Before writing: read the results page (Must)

The schedule row gives the keyword. The results page tells you what shape the page has to be.

Search the primary keyword the way a reader would: Google set to Malaysia (or the client's
market), in the page's language. Ubersuggest's SERP analysis gives the same list with volumes.
Open the top three to five results and note:

- **Format.** What ranks: a short answer, a service page, a long guide, a category page, a video,
  a forum thread. Match it.
- **AI Overview, featured snippet, People Also Ask.** Whether each appears, and what the AI
  Overview already says. A page that only repeats it earns no click, so note what it leaves out.
  People Also Ask questions are the first FAQ candidates.
- **What every result covers.** The reader expects it, so cover it.
- **What is stale or missing.** Old guidance, superseded products, no local detail.
- **What only this client can add.** Their own prices, people, devices, products, locations,
  process and specs.

**Each language gets its own read.** The Chinese and Malay results differ from the English ones,
so search each edition's own keyword, not a translation of the English one.

**A refresh starts from Search Console**: the page's queries over the last 28 days, and its title
and description beside the results above it.

Record the notes, five bullets per language, where the repo says (PR description, or commit
message body where there are no PRs). The review in section 13 checks the page against them.

## 3. One page, one intent (Must)

- Keep a keyword map: one primary keyword and one search intent per URL. Two pages never target
  the same query.
- Match the page type to the intent:

  | Intent | Page type |
  |---|---|
  | Informational | Guide or blog post |
  | Comparing options | Service, treatment or product page |
  | Local | Location page |
  | Navigational | Brand, branch or person page |

  Informational pages link down to the commercial page that carries the conversion.
- **Consolidate near-duplicates.** Check each in Search Console first. Fold anything useful into
  the stronger page, then 301 the weaker one to it.
- **No doorway pages.** Don't build `{service} in {city}` pages that differ only by the city name.
  Build a location page only where there is genuinely local content (address, people, what is
  offered there, how to get there). Google's scaled-content policy applies whether a person or a
  script wrote the pages.

## 4. The writing standard (every new or refreshed piece)

1. **Answer first (Must).** The first 40 to 60 words answer the question in the title, in plain
   language, standing on their own. Put the answer first because readers want it first. AI
   summaries and featured snippets also lift exactly this kind of passage. Each later section
   also opens with its own direct answer, then explains.
2. **Headings name the subject (Must).** Every H1, H2 and H3 names the actual thing it covers,
   so it makes sense read alone. "Why 'bulging disc' and 'herniated disc' get mixed up", not "Why
   the terms get mixed up". Vary the wording across headings: question forms, synonyms, the term
   plus a qualifier. Never paste the same exact-match phrase into every heading.
3. **Use the reader's question as the heading** where the reader is asking one ("Is pico laser
   safe for Asian skin?").
4. **Tables and step lists for structured content.** Comparisons, prices, timelines, specs and
   processes go in a table or numbered steps, not a wall of paragraphs.
5. **The client's own facts (Must).** Prices in RM, what happens at the visit, opening hours,
   where it is, model specs, who does it. AI answers can't make these up, and they are why a
   searcher still clicks.
6. **Sourced figures (Must).** Every statistic or factual claim a reader could doubt names its
   source and year: a regulator, a journal, the manufacturer, the government body. Open the
   source and check it says what you claim. Never guess a title, author or year. Follow the
   repo's house style for where the source sits: inline, or in a references list. Never cite a
   competitor. Never turn a source into an efficacy promise.
7. **FAQ of real follow-up questions (Should).** Take them from the page's Search Console queries
   and People Also Ask, not from imagination. Questions end in `?`. Answers are short and
   complete.
8. **Written for the language, not translated (Must).** Each edition targets the term people
   actually type in that language, from the keyword map. It has the same blocks as the English:
   every table, FAQ, image and product link. A dropped block raises no error and only shows on
   the page.
9. **Depth, not word count.** Cover what the reader needs to decide and act. There is no target
   length, and Google has said it has no preferred word count.
10. **House style (Must):**
    - No em dashes (`—`) anywhere a reader can see; use a comma, colon, bracket or full stop.
      En dashes in ranges (`10–15%`) are fine.
    - No superlatives or guarantees ("best", "No. 1", "guaranteed", "100%", "cheapest").
    - Plain words, short sentences.
11. **Don't:**
    - Keyword-stuff.
    - Chop a page into artificial chunks for AI, or write separate AI or Markdown versions of
      pages. Google's guide says none of this is needed.
    - Publish an AI draft that no one with knowledge of the subject has checked.

## 5. Who stands behind the page (E-E-A-T)

- **A named author (Must)**: a real person with a profile page on the site, never "Admin" or "the
  team" on a page about health, law or money. For businesses with no individual expert (product
  brands), the brand is the author and the expertise comes from its own published specs.
- **A named reviewer for health, legal and money topics (Must when claimed).** Show "Reviewed by
  [name, qualification] on [date]" on the page, and mirror it as `reviewedBy` and `lastReviewed`
  in the markup. **Set it only after a real review.** An honest blank is better than an invented
  review. Spread reviews across the panel rather than piling them on one name.
- **Honest dates (Must).** `datePublished` on publish. `dateModified` and a visible "updated" date
  only after a substantive change or a real re-review, never for a typo. Google discounts
  date-only edits.
- **Nothing invented (Must).** Prices, ratings, review counts, testimonials, opening hours,
  credentials and client figures come from the client or a cited source, never from the writer.
  Client figures carry the date the client gave them.
- **Regulated clients.** For Malaysian healthcare (MAB 3/2023, MMC, the Medicines (Advertisement
  and Sale) Act 1956):
  - No patient testimonials and no before/after photos.
  - No superlatives, guarantees or cure claims.
  - No price or facility comparisons.
  - No brand promotion of prescription drugs.

  The client's regulator, and any extra banned words, are recorded in the local file.

## 6. Technical foundations (Must unless marked)

- **Crawlable HTML.** Content, headings, internal links and the conversion link are in the
  server-rendered HTML, not behind client-only scripts or accordions that leave them out of the
  DOM. The conversion link is a real `<a href>`.
- **One canonical form.** One host (www or not), one trailing-slash policy and HTTPS. Every page
  has a self-referencing absolute canonical. Internal links never trigger a redirect.
- **Redirects.** Every legacy URL 301s in one hop to its closest equivalent, which returns 200.
  Removed content returns a real 404 or 410, never a styled 200.
- **Sitemap** of canonical, indexable 200 URLs only, with an honest `lastmod`.
- **hreflang.**
  - Reciprocal across every edition that exists (EN, MS, 中文), plus a self entry and one
    `x-default`.
  - Never point at a translation that isn't live; build hreflang and the sitemap from the same
    function.
  - `<html lang>` matches the edition.
- **Staging is never indexable.** Block it with a disallow or `noindex` decided at the host or
  deployment level, never by editing production `robots.txt`.
- **Titles and descriptions.**
  - Titles are unique and at most about 60 characters including any brand suffix, with the head
    keyword first.
  - Descriptions are 140 to 160 characters in English and Malay, and 70 to 115 in Chinese.
  - Only the homepage gets a site-level title.
- **Open Graph.**
  - Absolute `og:image` at 1200×630, plus `og:title`, `og:description` and `og:url`.
  - Check the preview in WhatsApp, which most clients' visitors share through.
- **Internal links.**
  - Real `<a href>` links, at least two contextual links per piece, all of which resolve, with
    descriptive anchor text (never "click here").
  - Every piece links up to its pillar or service page. No orphan pages.
- **Images.**
  - Real `<img>` or `next/image`, with width and height set, served as AVIF or WebP, with a
    descriptive filename and accurate alt text.
  - Decorative images get `alt=""`.
  - Never lazy-load the main (LCP) image.
- **Core Web Vitals (Should)**, measured at the 75th percentile per template, from field data:
  LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

## 7. AI crawlers (Must)

- **Allow the search and retrieval agents.** An engine can't cite what its bot can't fetch:
  - `Googlebot` (Search, AI Overviews, AI Mode)
  - `Bingbot` (Bing, Copilot, and much of ChatGPT search)
  - `OAI-SearchBot` and `ChatGPT-User`
  - `Claude-SearchBot` and `Claude-User`
  - `PerplexityBot`
  - `Applebot`

  Naming them in their own allow group, as Kaiteki's `app/robots.ts` does, makes the policy
  explicit.
- **Training crawlers are the client's decision**, recorded with its date in the local file:
  - `GPTBot`, `ClaudeBot`, `CCBot`, `Applebot-Extended`, `meta-externalagent`.
  - `Google-Extended`, which is a robots.txt control token, not a crawler. It doesn't affect
    Google Search or AI Overviews. It controls whether content is used for Gemini model training
    and for grounding answers in Gemini apps, so blocking it costs some Gemini visibility.
- **Check the live `/robots.txt`, not just the repo**, at onboarding and after any CDN or hosting
  change. Cloudflare's Managed robots.txt (AI Crawl Control) puts its own block, plus a second
  `User-agent: *` group, in front of whatever the site serves. It did this on kaiteki.my in 2026,
  and was still doing it on wawasan-ai.com on 7 Dec 2026. A WAF or "bot fight" mode can also
  block these agents outright.
- `robots.txt` is not privacy. Some user-triggered fetchers ignore it. Put anything sensitive
  behind authentication.

## 8. Structured data

- **One JSON-LD graph per page.** Nodes link by stable `@id`, and the graph is generated from
  the same data that renders the page, so byline, NAP and prices never drift. **Mark up only what
  is visible on the page.**
- **What to emit:**
  - `Organization`, or its most specific subtype (`MedicalClinic`, `LocalBusiness`, etc.), with
    logo, NAP and `sameAs` to the official profiles.
  - `WebSite`, without `SearchAction`, which Google retired in November 2024.
  - A `LocalBusiness` node per physical location, with its own address, geo and hours, linked to
    the brand by `parentOrganization`.
  - `Article` or `BlogPosting` with a `Person` author (`Physician` for doctors) and `publisher`.
  - `BreadcrumbList` on deep pages.
  - `MedicalWebPage` with `reviewedBy` and `lastReviewed` for reviewed health content.
  - `Product` for products. Leave out `offers` when the site shows no price.
- **Never** mark up `Review` or `AggregateRating` about the client on the client's own site.
  These are self-serving reviews: Google won't show stars for them, and they risk a manual
  action. They also mark up content the medical-advertising rules forbid. Ratings live on the
  Google Business Profile. Showing them on the page as social proof is fine; marking them up is
  not.
- **`FAQPage` is optional.** FAQ rich results ended for every site on 7 May 2026. If you emit it,
  it must mirror the visible FAQ word for word. A client can choose visible-only FAQs (Kaiteki
  does). Don't emit `HowTo`.
- Validate every template (Schema Markup Validator) whenever it changes.
- **Schema describes the page; it isn't a citation lever.** Google's guide says AI features need
  no special schema, and Ahrefs found no significant citation lift from it. Emit what is
  accurate and stop there.

## 9. The brand as one entity, and local presence

- **One canonical brand string**, used identically in copy, schema, Google Business Profile and
  directories.
- **Name, address and phone byte-identical everywhere**, fed from one source module in the repo
  and never retyped into a component. One stray old phone number in a directory weakens both
  local ranking and how AI engines resolve the business.
- **Google Business Profile complete for every location**:
  - Correct primary category, hours, photos, products or services, and Q&A.
  - A steady flow of real reviews, requested after the visit. Never incentivised or fabricated.
- **Citations** in reputable directories for the client's market, with an exact NAP match.
- `sameAs` links to the official profiles. Add a Wikidata item only if the client genuinely meets
  its notability bar.

## 10. Off-site presence (GEO)

AI answers cite heavily from outside the client's own site: YouTube, Reddit, Facebook, Wikipedia,
directories and news. Engines differ: Google's AI features lean on YouTube and forums, ChatGPT
on Wikipedia and Reddit.

- **Do:**
  - Publish explainer videos on the client's YouTube channel, with titles, descriptions and
    captions in each language the site serves.
  - Earn real mentions in local media and from professional bodies.
  - Offer the client's experts as quotable sources.
  - Keep directory listings accurate.
- **Don't:**
  - Astroturf Reddit or forums.
  - Buy reviews.
  - Run any off-site tactic the client's regulator forbids.
- **Bing matters for GEO**, because ChatGPT search and Copilot use its index. Verify the site in
  Bing Webmaster Tools, submit the sitemap and turn on IndexNow.

## 11. Pages that already rank (refresh track)

The cheapest clicks are on pages Google already shows.

- **Monthly**, list pages with high impressions, a CTR under about 1%, and a position of 1 to 10.
  Fix the title, description and opening answer first, not the body length. Offer what an AI
  summary can't: a price, the location, same-day availability, a photo guide, the model's
  dimensions.
- **Substantive refresh cadence:**

  | Page type | Refresh every |
  |---|---|
  | Competitive commercial pages | 3 to 6 months |
  | Guides | About 6 months |
  | Evergreen pages | 12 months |

  Make a real change (new facts, prices, products, re-reviewed claims) before touching the
  date.
- **Measure against a dated baseline.** Record the Search Console figures before the change, and
  re-measure four to eight weeks after.

## 12. Measurement (set up at onboarding)

- **GA4:**
  - The client's one conversion (for example `whatsapp_click` or a booking outbound click) is a
    key event.
  - Add a custom **AI assistants** channel group, ordered above Referral, matching
    `chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|deepseek\.com|meta\.ai`.
    Re-check the list quarterly as new assistants launch.
- **Search Console:** verify the domain property, submit the sitemap, and record the date data
  starts (the baseline).
- **Bing Webmaster Tools:** verify, submit the sitemap, turn on IndexNow, and read its AI
  Performance report for Copilot citations.
- **Monthly AI prompt log (Should).** Keep ten fixed prompts per client:
  - Mix category, local, question and brand prompts, in the languages the client serves.
  - Run them each month in ChatGPT, Gemini, Google AI Mode and Perplexity.
  - Log whether the client is named, whether it is linked, whether the description is
    accurate, and which competitors are named.
  - Use the same prompts every month so the log is comparable. Default location:
    `docs/seo/ai-visibility-log.md`.
- **Report enquiries, not only clicks.** Search Console can't see assistant queries. A zero in
  impressions doesn't prove zero demand: it can't separate "nobody searches this" from "we don't
  rank for it". Don't drop a term people use in conversation on impression data alone.
- **When Search Console and Ubersuggest disagree, Search Console wins.** Ubersuggest's Malaysian
  volumes are relative signals, not counts.

## 13. Before merge: a fresh session reviews the page (Must)

The session that wrote a page remembers what it meant to write, not what rendered. Give a new
session (or subagent) only:

- the schedule row
- the results-page notes
- the built page on staging, a preview deploy or a local production build

Not the drafting conversation. It reads every language edition and checks:

1. The title's question is answered in the first 40 to 60 words.
2. Every heading names its subject.
3. Every figure is sourced, true for this client, and not borrowed from another product, branch
   or person.
4. No banned claim: section 5's list plus the local file's.
5. At least two internal links, all resolving, including one up to the pillar or service page.
6. Title and description lengths are within section 6's limits.
7. The author and reviewer are real; the dates are honest.
8. Each edition targets its own keyword-map term and has the same blocks as the English.
9. It covers what the results-page notes say every result covers, plus the thing only this
   client can add.
10. Schema validates and matches what is visible.
11. The schedule row's status is updated in the same commit.

It returns defects, each naming the section, what is wrong and the fix ("FAQ 2: the 90 cm width
is the V929's, not this hood's. Use its own drawing or cut it"), not "make it more engaging".
Fix only those sections, then review them again: **two rounds at most**. List anything still
open in the PR or commit under **Open**.

## 14. Settled decisions

Don't reopen these without new evidence. If evidence changes, update this table at the source.

| Question | Decision | Why |
|---|---|---|
| `llms.txt` | Optional. No new work for it. An existing one stays only if it is generated from the site's own data, so it can't drift | Google said in June 2026 that it neither helps nor harms Search; no major engine has said it uses the file |
| `FAQPage` markup | Optional, and only if it mirrors the visible FAQ exactly | FAQ rich results ended 7 May 2026; the markup still parses with no penalty |
| `HowTo` markup | Don't emit | Rich results removed in 2024 |
| `SearchAction` | Don't emit | Sitelinks search box retired 21 Nov 2024 |
| Self-serving `Review` / `AggregateRating` | Never | Google policy; manual-action risk; medical-advertising rules |
| Word-count targets | None | Google has no preferred length; depth decides |
| AI-only rewrites, chunking, Markdown copies of pages | Don't | Google's AI features guide, May 2026 |
| Training crawlers | The client's decision, recorded in the local file | It doesn't affect Search; `Google-Extended` costs some Gemini visibility |
| Retrieval crawlers | Always allowed | An engine can't cite a page it can't fetch |

## 15. Onboarding a new client

In `seo-client-tracker`:

1. Add the client's JSON (README, "Adding a client"), then run `npm run hooks:install`.
2. Run `npm run playbook:install -- <client-id>`. It commits this playbook, a starter
   `docs/seo-playbook.local.md` and the agent-file pointer to a new branch in the client repo.
   Merge that branch.

In the client repo, fill in `docs/seo-playbook.local.md`:

3. Client facts: site, languages, conversion, who stands behind the content, regulator and banned
   words, training-crawler decision.
4. Where the repo's detailed rules live.
5. Open gaps: run the rest of this list and record what fails.

Then set up and check:

6. The live `/robots.txt` and CDN bot settings (section 7).
7. Search Console baseline, GA4 key event and AI channel group, Bing Webmaster Tools with
   IndexNow (section 12).
8. Google Business Profile audit, and the NAP source module in the repo (section 9).
9. `Organization` and `WebSite` schema on the homepage (section 8).
10. A keyword map with one keyword per URL, and the content schedule file the tracker reads
    (section 3).
11. A Search Console baseline for the last 28 days, and the first AI prompt log entry
    (section 12).

## Sources

Checked December 2026. The AI-search material moves fastest: re-verify it by the `reverify-by`
date at the top.

- Google Search Central:
  - "Optimizing your website for generative AI features on Google Search" (May 2026, updated
    July 2026)
  - The FAQPage structured data notice (FAQ rich results ended 7 May 2026)
  - The Google-Extended token overview
  - Structured data policies (self-serving reviews)
  - Sitelinks search box retirement (Oct 2024)
  - Helpful, people-first content
  - The March 2024 spam policies (scaled content, doorways)
- Search Engine Roundtable and Search Engine Land coverage of Google's June 2026 statement that
  `llms.txt` neither helps nor harms Search.
- Aggarwal et al., "GEO: Generative Engine Optimization", KDD 2024 (arXiv 2311.09735): sourced
  statistics, quotations and citations raised visibility in AI answers by up to 40%; keyword
  stuffing did not.
- Ahrefs, "AI Overviews reduce clicks by 58%" (Feb 2026), and its finding of no significant
  citation lift from schema.
- Pew Research Center, users click a result 8% of the time with an AI summary against 15%
  without (July 2025).
- BrightEdge AI Overview tracking for health queries (2025 to 2026); seoClarity's overlap study
  of AI Overview citations and top-20 results.
- Peec AI, top domains cited by AI search, 30 million sources (March 2026).
- OpenAI and Anthropic crawler documentation (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`,
  `Claude-SearchBot`, `Claude-User`, `ClaudeBot`).
- Bing Webmaster Blog, "Introducing AI Performance in Bing Webmaster Tools" (Feb 2026).
- Ministry of Health Malaysia, *Advertising Guidelines for Healthcare Facilities and Services*
  (MAB 3/2023).
- Client repos: Kaiteki `docs/02-seo-guidelines-2026.md` and `content/blog/AUTHORING.md`; Chye
  `docs/seo-geo-aeo-plan.md`; Persistence `.claude/skills/persistence-content-builder/SKILL.md`;
  Vatti `CLAUDE.md` ("Writing a scheduled piece").
