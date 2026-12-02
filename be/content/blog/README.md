# Blog content files

Blog posts written in the repo. On every backend start, after the migrations,
`src/db/importContent.ts` creates any post here that the database does not have yet,
matched on locale and slug. It never deletes a post and never changes the text of one that
exists, so once a post is live its database copy is the one that counts: correct it in the
admin panel (`/admin/blog`), not here.

**One exception, photos.** Photos often arrive after a post is live, so an existing post takes
them from its file on the next deploy: the `featureImage` when the post has no cover, and the
file's `image` blocks when the post has no image yet and every other block is still exactly
what the file holds (nobody has edited it in admin). If it has been edited, the importer logs
it and you add the photos in the admin editor instead.

**Fixing text in a live post: `be/content/corrections.json`.** Each entry is
`{ "locale", "slug", "block": "<exact current content of one block>", "becomes": "<new content>" | null, "reason", "date" }`.
On deploy the importer replaces that block (or removes it when `becomes` is null) only while it
still holds exactly `block`, so it runs once and never overwrites an edit made in admin since.
Change the post's content file the same way; the guard fails if the file and the correction
disagree. Entries stay in the file as the record of what was corrected and why.

## One file per post per language

`<slug>.<locale>.json`, for example `mdac-malaysia.en.json`.

```json
{
  "title": "Shown as the H1 and the page <title>; keep it under 60 characters",
  "slug": "lowercase-latin-and-hyphens",
  "locale": "en",
  "status": "PUBLISHED",
  "metaDescription": "Under 160 characters",
  "featureImage": null,
  "translationOf": { "locale": "en", "slug": "mdac-malaysia" },
  "contentBlocks": [
    { "blockType": "paragraph", "content": "<p>HTML. Links: <a href=\"/travel-sim-malaysia\">text</a></p>" },
    { "blockType": "h2", "content": "Plain text heading" },
    { "blockType": "cta", "content": { "heading": "...", "subheading": "...", "buttonText": "...", "url": "https://ttklia.com/...?utm_source=teeko&utm_medium=blog&utm_campaign=..." } }
  ]
}
```

- `translationOf` only on a BM or 中文 version; it joins the English post's translation group
  (hreflang and the language switcher). The original must exist first.
- Block types: `h2`, `h3`, `h4`, `paragraph` (HTML), `image`, `cta`, `restaurant`.
- Images: put the file in `fe/public/images/blog/<slug>/` (covers in `fe/public/images/blog/covers/`)
  and reference it as `/images/blog/...`, or use an `https://` URL already uploaded in admin. An
  image block is `{ "blockType": "image", "imageSize": "large", "content": { "url": "...", "alt": "...",
  "caption": "..." } }`. `caption` is HTML shown under the photo; a Creative Commons photo must carry
  its credit there (author linked to the file page, licence linked, "via Wikimedia Commons, resized").
  Only use photos whose licence allows commercial use (CC0, CC BY, CC BY-SA), never one copied from
  another website.
- A restaurant card is `{ "blockType": "restaurant", "restaurantId": "<uuid>" }`, no `content`.
  The card shows the restaurant's own database row, so describe it in the paragraph around it
  only from that row. A card whose restaurant is not in the database being imported into
  (staging has different rows from production) is left out with a log line. Tables go in a
  `paragraph` block as HTML with inline styles; the site has no table styling of its own.
- Internal links in BM and 中文 posts must carry `/ms` or `/zh`; paragraph HTML is not
  localised automatically.
- `status: "DRAFT"` imports the post without publishing it.

## Before writing: read the results page

The schedule row gives the keyword. The results page tells you what shape the post has to
be, and most weak posts were the wrong shape before a word was written.

Search the primary keyword as a traveller would: Google set to Malaysia, in the post's
language. Ubersuggest's SERP analysis (Malaysia) gives the same list with volumes. Open the
top three to five results and note:

- **Format.** What ranks: a short answer, a listicle, a long guide, a map pack, a forum
  thread, an official page. Match it.
- **AI Overview, featured snippet, People Also Ask.** Whether each appears, and what the AI
  Overview already says. A post that only repeats it earns no click, so note what it leaves
  out. The People Also Ask questions are the first candidates for the post's questions.
- **What every result covers.** The reader expects it. Cover it.
- **What is stale or missing.** Closed outlets, old terminal layouts, prices with no date.
- **What only Teeko can add.** Restaurant rows from the database, on-the-ground KLIA and
  KLIA2 detail, and the ttklia.com route.

**Each language gets its own read.** The Chinese and Malay results pages differ from the
English one, so search each edition's own keyword, not a translation.

Put the notes, five bullets per language, wherever the post is handed over for merge (the
PR or merge description, or the report to whoever merges). The review below checks the post
against them.

## Before the merge: a fresh session reviews it on staging

Once a post reaches production its database copy is the one that counts and this file is
never re-read, so the last cheap moment to fix it is on staging. The session that wrote the
post is the worst judge of it: it remembers what it meant to write, not what shipped. Give
the review to a new Claude session, or a subagent, that has only the schedule row, the
results-page notes and the staging URLs. Not the drafting conversation.

It reads the post on staging.teeko.ai, all three languages, and checks:

1. The question is answered in the opening paragraph.
2. Every fact about Teeko comes from `fe/src/lib/business.ts`; every place not in the
   database links its public listing, carries no rating or review count, and is called halal
   only when JAKIM or its own certificate says so.
3. Nothing the guards' banned list would catch in spirit: "best", "#1", "cheapest",
   "official partner", guarantees.
4. A `cta` block carries the ttklia.com route.
5. It covers what the results-page notes say every result covers, and has the thing only
   Teeko can add.
6. Each language edition has the same blocks as the English: every table, image,
   restaurant card and CTA. Compare block by block. A dropped block raises no error and
   only shows on the page.

It returns defects, each naming the block, what is wrong and the fix. "Make it more
engaging" is not a defect. "Block 4: the opening hours have no source. Link the listing or
cut them" is. Fix only the blocks it names, review those again, **two rounds at most**, and
hand anything still open to the person who merges under **Open**.

## Checks

`npm test` in `fe/` runs the guard tests over these files: banned claims, no em or en dashes,
ttklia.com links use `TTKLIA_URL`, internal links resolve and keep the reader's language.
The importer itself skips (and logs) any file that is not valid, so a bad file can never
stop the backend from starting.

To add a photo later, upload it in the admin editor; the post already exists, so the file
here is not re-read.
