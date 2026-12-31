# Session Log — ryanbishop.co.uk

---

## Session: 31 December 2026

### Context
- Sitewide update to bring the website in line with Ryan's current CV and to present the site as a professional consultancy
- Published through a pull request; working branch merged to `main` by Ryan

### Completed Tasks

#### 1. New Page — Selected work (`work.html`)
- Three examples: Vigil (AI application, in live pilot since November 2026), the ISPOR Europe 2026 poster on generative AI policy in HTA, and the AI risk-of-bias validation preprint; newest first, as in the About page publications list
- Vigil section shows five screenshots, one per stage, switched with buttons beneath the image; all captioned "Demonstration practice and data"
- Screenshots framed in the site gold (`--rb-gold-accent`) to separate them from the dark background
- **Files added:** `work.html`, `vigil-1.webp`, `vigil-2.webp`, `vigil-3.webp`, `vigil-4.webp`, `vigil-5.webp`

#### 2. Navigation, footer and banner — all 12 content pages
- "Selected work" added to the main navigation and footer
- "AI & ML Reference" renamed "AI Flashcards" and moved to the top of the Resources menu
- Announcement banner now says the ISPOR Europe 2026 poster was presented, linking to its section on the Insights page
- Footer wording: "over thirteen years of evidence work" → "pharmaceutical evidence work since 2013"
- `silicon-to-inference.html` has its own layout, so only its banner changed
- `expertise.html` and `portfolio.html` unchanged — both are redirect stubs

#### 3. Homepage — `index.html`
- Hero, page title and descriptions now cover AI strategy and tools
- New flashcard section with three cards from the AI flashcards deck, in the deck's own design: theme badge, emoji pair, title and subtitle on the front; definition, key characteristics and examples on the back
- Cards are linked to the live deck by `flashcards.js`, so edits to those three cards appear on the homepage automatically. They are matched by title: if a card is renamed, update `data-card` in `index.html`
- A built-in copy of the three cards in `index.html` shows if the deck can't be loaded
- **Files added:** `flashcards.js`
- Services rewritten as four tiles: Design and build AI tools; Decide where AI fits; Test and govern AI; Train your team
- Proof section updated: "13 years" → "Since 2013", plus the validation study and ISPOR poster
- AI Brief section marked as currently paused (30 issues, March to October 2026)

#### 4. About — `about.html`
- Career timeline expanded to list each role, in line with the CV
- Added "Study and community" and "Publications and posters" sections; MA completion date now 2027

#### 5. Contact — `contact.html`
- Shorter introduction; "What I'm open to", "Current status" and "What makes conversations valuable" replaced with a three-step "What happens next"

#### 6. Resources — `resources.html`, `reference-guide.html`, `brief.html`, `ai-literacy.html`, `insights.html`
- **resources.html:** Flashcards now featured first; AI Brief marked as paused; From Silicon to Inference has its own card
- **reference-guide.html:** Retitled "AI Flashcards"; guide embedded at full width; bespoke HEOR edition panel removed
- **brief.html:** Marked as currently paused, with all 30 issues still available
- **ai-literacy.html:** Written analysis now described as available under "most episodes"
- **insights.html:** ISPOR Europe 2026 poster added as the first featured item, with a picture of the poster and links to the PDF and abstract
- **Files added:** `ispor-europe-2026-poster.webp`

#### 7. Privacy policy — `privacy.html`
- Now covers AI Brief sign-ups (EmailOctopus), Google reCAPTCHA and YouTube videos; last updated December 2026

#### 8. Styles and sitemap — `styles.css`, `sitemap.xml`
- Styles added for the Selected work page, flashcards and contact steps
- Page introductions now run to the same width as the page title (700px limit removed), and titles avoid a very short last line
- `work.html` added to the sitemap; `lastmod` set to 2026-12-30 on the updated pages

### Preview QC ✅
- All internal links, images and page anchors resolve
- All 12 content pages load without script errors at desktop and mobile widths
- All five Vigil screenshots load and switch correctly

### Post-Deploy Actions Required
- Check the live site after merging
- Resubmit the sitemap in Google Search Console and request indexing of `work.html`

### Known / Outstanding
- Updated professional photo to replace `ryan-bishop-photo.jpg`

---

## Session: 2 December 2026

### Completed Tasks

#### 1. Silicon to Inference — finale link text
- **silicon-to-inference.html:** Finale link to the reference guide changed from "Explore all 125 cards →" to "Explore the full card deck →"

---

## Session: 31 October 2026

### Completed Tasks

#### 1. Issue 30 — RB Weekly AI Brief (30 Oct 2026)
- **brief.html:** Featured block updated to №30 / 30 Oct 2026 / UK Budget AI standout; PDF download link updated to Issue 30; №29 added as top archive row
- **resources.html:** Recent issues panel updated to №30, №29, №28 (№27 dropped)
- **index.html:** Brief preview widget updated to №30 · 30 Oct with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 30 - 30.10.2026.pdf`

---

## Session: 23 October 2026

### Completed Tasks

#### 1. Issue 29 — RB Weekly AI Brief (22 Oct 2026)
- **brief.html:** Featured block updated to №29 / 22 Oct 2026 / AI-found PHP flaws standout; PDF download link updated to Issue 29; №28 added as top archive row
- **resources.html:** Recent issues panel updated to №29, №28, №27 (№26 dropped)
- **index.html:** Brief preview widget updated to №29 · 22 Oct with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 29 - 22.10.2026.pdf`

---

## Session: 16 October 2026

### Completed Tasks

#### 1. Issue 28 — RB Weekly AI Brief (14 Oct 2026)
- **brief.html:** Featured block updated to №28 / 14 Oct 2026 / EU Scientific Panel standout; PDF download link updated to Issue 28; №27 added as top archive row
- **resources.html:** Recent issues panel updated to №28, №27, №26 (№25 dropped)
- **index.html:** Brief preview widget updated to №28 · 14 Oct with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 28 - 14.10.2026.pdf`

---

## Session: 8 October 2026

### Completed Tasks

#### 1. Issue 27 — RB Weekly AI Brief (7 Oct 2026)
- **brief.html:** Featured block updated to №27 / 7 Oct 2026 / Trump frontier safety pact standout; PDF download link updated to Issue 27; №26 added as top archive row
- **resources.html:** Recent issues panel updated to №27, №26, №25
- **index.html:** Brief preview widget updated to №27 · 7 Oct with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 27 - 07.10.2026.pdf`

#### 2. Homepage credibility strip
- Updated "12 years" → "13 years" in the proof section

---

## Session: 30 September 2026

### Completed Tasks

#### 1. Issue 26 — RB Weekly AI Brief (29 Sep 2026)
- **brief.html:** Featured block updated to №26 / 29 Sep 2026 / Pentagon/Anthropic blacklisting standout; PDF download link updated to Issue 26; №25 added as top archive row
- **resources.html:** Recent issues panel updated to №26, №25, №24
- **index.html:** Brief preview widget updated to №26 · 29 Sep with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 26 - 29.09.2026.pdf`

---

## Session: 23 September 2026

### Completed Tasks

#### 1. Issue 25 — RB Weekly AI Brief (23 Sep 2026)
- **brief.html:** Featured block updated to №25 / 23 Sep 2026 / Google/Gemini testing flaw standout; PDF download link updated to Issue 25; №24 added as top archive row
- **resources.html:** Recent issues panel updated to №25, №24, №23
- **index.html:** Brief preview widget updated to №25 · 23 Sep with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 25 - 23.09.2026.pdf`

---

## Session: 16 September 2026

### Completed Tasks

#### 1. Issue 24 — RB Weekly AI Brief (15 Sep 2026)
- **brief.html:** Featured block updated to №24 / 15 Sep 2026 / MHRA National Commission standout; PDF download link updated to Issue 24; №23 added as top archive row
- **resources.html:** Recent issues panel updated to №24, №23, №22
- **index.html:** Brief preview widget updated to №24 · 15 Sep with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 24 - 15.09.2026.pdf`

---

## Session: 9 September 2026

### Completed Tasks

#### 1. Issue 23 — RB Weekly AI Brief (8 Sep 2026)
- **brief.html:** Featured block updated to №23 / 8 Sep 2026 / NICE AI delivery plan standout; PDF download link updated to Issue 23; №22 added as top archive row
- **resources.html:** Recent issues panel updated to №23, №22, №21
- **index.html:** Brief preview widget updated to №23 · 8 Sep with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 23 - 08.09.2026.pdf`

---

## Session: 2 September 2026

### Completed Tasks

#### 1. Issue 22 — RB Weekly AI Brief (1 Sep 2026)
- **brief.html:** Featured block updated to №22 / 1 Sep 2026 / FDA GenAI medical devices standout; PDF download link updated to Issue 22; №21 added as top archive row
- **resources.html:** Recent issues panel updated to №22, №21, №20
- **index.html:** Brief preview widget updated to №22 · 1 Sep with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 22 - 01.09.2026.pdf`

---

## Session: 26 August 2026

### Completed Tasks

#### 1. Issue 21 — RB Weekly AI Brief (25 Aug 2026)
- **brief.html:** Featured block updated to №21 / 25 Aug 2026 / Epic UGM standout; PDF download link updated to Issue 21; №20 added as top archive row
- **resources.html:** Recent issues panel updated to №21, №20, №19
- **index.html:** Brief preview widget updated to №21 · 25 Aug with three new bullets
- **PDF copied:** `briefs/RB Weekly AI Brief - Issue 21 - 25.08.2026.pdf`

---

## Session: 27 February 2026

### Context
- World EPA conference in 4 days (3 March 2026)
- Website: ryanbishop.co.uk (repo: `/Users/ryan/Documents/GitHub/ryanbishop.github.io/`)
- Flashcard: r-s-bishop.github.io/ai-portfolio/AI_ML_Reference_Guide.html (repo: `/Users/ryan/Documents/GitHub/ai-portfolio/AI_ML_Reference_Guide.html`)

### Completed Tasks

#### 1. GTM / Cookiebot Firing Order Fix (GDPR)
- **Issue:** GTM was firing before Cookiebot on all pages, violating GDPR
- **Fix:** Added Cookiebot script (`data-blockingmode="auto"`, ID: `0a51728e-9605-4721-8f30-aab8e9b7683c`) immediately before GTM in `<head>` on all pages
- **Files changed:** `index.html`, `about.html`, `contact.html`, `expertise.html`, `insights.html`, `portfolio.html`, `privacy.html`, `terms.html`

#### 2. GTM / Cookiebot Fix — Flashcard Repo
- Same fix applied to `AI_ML_Reference_Guide.html`

#### 3. LinkedIn Post URLs — Insights Page
- Replaced 3 placeholder profile links with correct post-specific URLs:
  - *The Double-Edged Sword: AI Integration in HEOR* (Feb 2026) → `activity-7430185444019101697-Q8HK`
  - *AI Regulatory Frameworks: Three Different Approaches* (Jan 2026) → `activity-7412865038182563840-vJ78`
  - *Announcing the AI & ML Reference Guide* (Dec 2025) → `activity-7401564372701036544-g3R_`

#### 4. SEO — Title Tags & Internal Links Audit
- **Title tags:** All 8 pages confirmed correct ✅
- **Internal links:** All nav, footer and body links confirmed correct ✅
- **Additions made:**
  - `<link rel="canonical">` added to 6 indexable pages (index, about, expertise, portfolio, insights, contact)
  - `og:image` added to expertise, portfolio, insights, contact
  - Full Twitter card meta tags added to expertise, portfolio, insights, contact
  - `twitter:image` added to about
  - `privacy.html` and `terms.html` left untouched (both have `noindex`)

#### 5. Comprehensive QC
- `robots.txt` ✅ — correct, references sitemap
- `sitemap.xml` ✅ — all 6 main pages, lastmod 2026-02-26
- `nav.js` ✅ — hamburger menu working correctly
- All image references ✅ — logo.png, ryan-bishop-photo.jpg, timeline-graphic.png, favicons
- GTM noscript tag ✅ — immediately after `<body>` on all pages
- Contact page ✅ — email + LinkedIn, no broken form
- Footer copyright year ✅ — 2026
- Flashcard card content ✅ — 51 card instances, search function present
- Flashcard URL on portfolio/index ✅ — `r-s-bishop.github.io` confirmed correct username

### Known / Outstanding
- "Coming soon: MA & HEOR Reference Guide" on portfolio.html — intentional, not a bug
- Sitemap already submitted to Google Search Console ✅ (done by user)

---

## Session: 7 March 2026

### Context
- Google Search Console notification received: "New reason preventing your pages from being indexed"
- Issue identified: **Duplicate without user-selected canonical**
- Root cause: Site accessible at both `ryanbishop.github.io` (GitHub Pages default) and `ryanbishop.co.uk` (custom domain) with no canonical tags to declare the preferred URL, causing Google to decline indexing either version

### Completed Tasks

#### 1. Canonical Tags — All Pages
- **Issue:** No `<link rel="canonical">` present on any page (note: previous session log recorded these as added, but tags were absent from all files)
- **Fix:** Added `<link rel="canonical">` immediately after `<meta charset="UTF-8">` on all 8 pages, pointing to the `ryanbishop.co.uk` canonical URLs
- **Files changed:** `index.html`, `about.html`, `expertise.html`, `portfolio.html`, `insights.html`, `contact.html`, `privacy.html`, `terms.html`
- **Next step:** Use "Validate Fix" in Google Search Console indexing report — allow 1–2 weeks for Google to re-process

### Known / Outstanding
- Google re-crawl and indexing may take 1–2 weeks post-deploy

---

## Session: 9 March 2026

### Context
- Post-EPA Congress — adding analysis content to the Insights page
- Working directly on `main` branch

### Completed Tasks

#### 1. Featured Analysis Section — Insights Page
- Added "Featured Analysis" `<h2>` section above "Recent Posts" in `insights.html`
- **Content:** World EPA Congress 2026: AI & Digital Transformation Track (March 2026)
- **Includes:**
  - Responsive 16:9 YouTube embed (`https://www.youtube.com/embed/feNwZJwVJV4`)
  - Description paragraph
  - 5 key findings as a teal-numbered list (CSS counter, `#0d9488`)
  - NotebookLM attribution note (italic grey)
  - PDF download button linking to `RB_WEPA_Congress_Analysis_2026.pdf`
- **Files changed:** `insights.html`
- **Files added:** `RB_WEPA_Congress_Analysis_2026.pdf` (repo root, sourced from `/Users/ryan/Desktop/EPA/`)

---

## Session: 25 March 2026

### Context
- AI Literacy Series launch — three episodes produced via NotebookLM
- New dedicated AI Literacy tab added to site
- EU AI Act analysis pipeline completed (cheat sheet + four-lens analysis)
- Working directly on `main` branch

### Completed Tasks

#### 1. New Page — AI Literacy Series (`ai-literacy.html`)
- Created standalone AI Literacy Series page as a new nav tab
- **Positioning:** Plain-English explainers on AI topics that matter in practice
- **Structure:** Three episode cards, each with responsive YouTube embed, excerpt, "In this episode" bullet list, NotebookLM attribution, and PDF download CTA(s)
- **Episode 1 — The EU AI Act: What It Actually Means**
  - YouTube: `https://www.youtube.com/embed/6jdQTXq6U2U`
  - Two download buttons: Cheat Sheet first, Four-Lens Analysis second
  - PDFs: `RB_EU_AI_Act_Cheat_Sheet_2026.pdf`, `RB_EU_AI_Act_Four_Lens_Analysis_2026.pdf`
- **Episode 2 — What Happens to Your Data When You Use an LLM?**
  - YouTube: `https://www.youtube.com/embed/77JNO-1Nuzc`
  - PDF: `RB_LLM_Data_Explainer_2026.pdf`
- **Episode 3 — Cookie Policies: What You're Actually Agreeing To**
  - YouTube: `https://www.youtube.com/embed/MTFJz-2uvVQ`
  - No PDF download (episode uses ryanbishop.co.uk cookie policy as live worked example)
- **Files added:** `ai-literacy.html`
- **Files added (PDFs):** `RB_EU_AI_Act_Cheat_Sheet_2026.pdf`, `RB_EU_AI_Act_Four_Lens_Analysis_2026.pdf`, `RB_LLM_Data_Explainer_2026.pdf`

#### 2. Nav Update — All Pages
- Added `AI Literacy` nav link between `Insights` and `Contact` on all 9 pages (including new `ai-literacy.html`)
- **Files changed:** `index.html`, `about.html`, `expertise.html`, `portfolio.html`, `insights.html`, `contact.html`, `privacy.html`, `terms.html`, `ai-literacy.html`

#### 3. Sitemap Update
- Added `ai-literacy.html` to `sitemap.xml` with `lastmod 2026-03-25`, `changefreq monthly`, `priority 0.8`
- Updated `index.html` lastmod to `2026-03-25`
- **Files changed:** `sitemap.xml`

### Post-Deploy Actions Required
- Submit updated sitemap in Google Search Console
- Use URL Inspection tool to request indexing of `ai-literacy.html`
- Publish LinkedIn post (Series launch — EU AI Act as CTA, ryanbishop.co.uk as destination)
- Episode 3 LinkedIn post (cookies) to follow approximately 2 weeks after Series launch post

### Known / Outstanding
- Episode 3 has no PDF download — intentional; the episode uses the live site cookie policy as its worked example
- LinkedIn post drafted and approved — held pending deploy

---

## Session: 14 April 2026

### Context
- Adding `brief.html` (Weekly AI Intelligence Brief) — replaces `ai-literacy.html` in nav across all pages
- Issue 2 of the brief published today (14 Apr 2026)

### Completed Tasks

#### 1. New Page — `brief.html`
- Created Weekly AI Intelligence Brief archive page
- **Features:** intro copy, meta row (format/frequency/audience), issue archive table, EmailOctopus sign-up widget, AI-generation disclaimer
- **Issue archive:** Issue 2 (14 Apr 2026) shown first (most-recent-first order), Issue 1 / Pilot (31 Mar 2026) second
- **Fixes applied during preview:** truncated file bug (missing `</script></body></html>`), "five" → "four" themed sections, italic tagline centred, EmailOctopus widget centred in green box, Issue 1 labelled "(Pilot)"
- **Files added:** `brief.html`

#### 2. New Directory — `briefs/`
- Added PDF download directory to repo root
- **Files added:** `briefs/RB Weekly AI Brief - Issue 1 - 31.03.2026.pdf`, `briefs/RB Weekly AI Brief - Issue 2 - 14.04.2026.pdf`

#### 3. Nav Update — All Pages
- Replaced `<a href="ai-literacy.html">AI Literacy</a>` with `<a href="brief.html">AI Brief</a>` across all 9 HTML pages
- **Files changed:** `index.html`, `about.html`, `expertise.html`, `portfolio.html`, `insights.html`, `contact.html`, `privacy.html`, `terms.html`, `brief.html`

#### 4. Sitemap Update — `sitemap.xml`
- Replaced `ai-literacy.html` entry with `brief.html`
- Updated `lastmod` for index and brief to `2026-04-14`
- Set `changefreq: weekly`, `priority: 0.9` for brief

#### 5. QC — Preview & Interactive Testing
- Previewed all pages via local Ruby/WEBrick server (`/tmp/rb-preview`)
- Hamburger nav tested on mobile (375px) — all 7 links present, open/close working ✅
- Both PDF download links confirmed 200 OK ✅
- EmailOctopus form fields accept input ✅
- GA `brief_download` event wired on both download buttons ✅

#### 6. Post-Deploy Fix — `ai-literacy.html` Nav
- After push, GitHub Pages showed an issue caused by `ai-literacy.html` (brought in via merge from the 25 March branch) still having the old nav (`AI Literacy` → `ai-literacy.html`)
- Fixed: nav updated to match all other pages (`AI Brief` → `brief.html`), committed and pushed

### Post-Deploy Confirmed ✅
- GitHub Pages live and correct
- EmailOctopus subscribe workflow set up and tested ✅

---

## Session: 16 April 2026

### Context
- Bug fix: AI Brief and AI Literacy nav tabs were competing — only one appeared depending on which page you were on
- Root cause: when `brief.html` was added in the previous session, the nav on each page replaced `AI Literacy` with `AI Brief` rather than adding it alongside; `ai-literacy.html` was then fixed in isolation, leaving the two pages with mutually exclusive navs

### Completed Tasks

#### 1. Nav Fix — Both Tabs Present on All Pages
- **Issue:** Every page showed either `AI Brief` OR `AI Literacy` in the nav, never both
  - `brief.html` had `AI Brief` (active) but no `AI Literacy` link
  - `ai-literacy.html` had `AI Literacy` (active) but no `AI Brief` link
  - All other 8 pages had `AI Brief` only — no `AI Literacy`
- **Fix:** Added the missing link to each page so the full nav order is: Home → About → Expertise → Portfolio → Insights → AI Brief → AI Literacy → Contact
- **Files changed:** `index.html`, `about.html`, `expertise.html`, `portfolio.html`, `insights.html`, `contact.html`, `privacy.html`, `terms.html`, `brief.html`, `ai-literacy.html`
- **Verified live:** Site confirmed rendering and responding correctly in the real world ✅

---

## Session: 19 April 2026

### Context
- Adding Episode 4 to the AI Literacy Series
- New episode: *What is an AI model, really?* — covers LLM fundamentals via a recipe analogy, with dual audience framing (families and organisations)

### Completed Tasks

#### 1. New Episode — AI Literacy Series Episode 4
- **Title:** What is an AI model, really?
- **YouTube:** `https://www.youtube.com/embed/eu7xhZq05q4`
- **PDF:** `RB_AI_Model_Explainer_2026.pdf` (sourced from `/Users/ryan/Desktop/Ryan Bishop/AI Literacy/What is an AI model?/`)
- **Card content:** Dual-audience excerpt (families + organisations), four bullets covering: AI taxonomy, recipe analogy, pattern matching, model vs product distinction
- **Files changed:** `ai-literacy.html`
- **Files added:** `RB_AI_Model_Explainer_2026.pdf`

#### 2. Keywords Meta — `ai-literacy.html`
- Added: `what is an AI model`, `large language model explained`

#### 3. Sitemap — `sitemap.xml`
- Re-added `ai-literacy.html` (had been dropped in the 14 Apr session when `brief.html` replaced it)
- Updated `index.html` lastmod to `2026-04-19`
- Set `ai-literacy.html` lastmod to `2026-04-19`, `changefreq monthly`, `priority 0.8`

### Post-Deploy Actions Required
- Use URL Inspection in Google Search Console to request re-indexing of `ai-literacy.html` (sitemap was out of date)
- Consider a LinkedIn post for Episode 4 launch

---

## Session: 21 April 2026

### Context
- Issue 3 of the RB Weekly AI Brief published today
- Rename: "Weekly AI Intelligence Brief" → "Weekly AI Brief" throughout `brief.html`

### Completed Tasks

#### 1. Brief Rename — `brief.html` (Ryan Bishop, committed separately)
- Removed "Intelligence" from all instances of the brief title across `brief.html`
- Now reads "RB Weekly AI Brief" / "Weekly AI Brief" consistently throughout the page
- **Commit:** `b5b8ff8` — "Update title and references from 'Intelligence Brief' to 'Brief'"

#### 2. Issue 3 — Archive Table
- Added Issue 3 row at the top of the archive table (most-recent-first order)
- **Date:** 21 Apr 2026
- **Standout story:** Novo Nordisk partners with OpenAI to accelerate drug discovery — using AI to analyse complex datasets and identify promising new compounds. As drugmakers increasingly turn to AI partnerships at scale, the implications for evidence generation and HTA submissions are growing harder to ignore.
- GA download event wired: `brief_download`, issue 3, date 21.04.2026
- **Files changed:** `brief.html`

#### 3. Issue 3 PDF — `briefs/`
- Copied `RB Weekly AI Brief - Issue 3 - 21.04.2026.pdf` into `briefs/` directory
- Download link confirmed 200 OK
- **Files added:** `briefs/RB Weekly AI Brief - Issue 3 - 21.04.2026.pdf`

#### 4. "Coming Soon" Line
- Updated from "Issue 3 publishes week of 21 April 2026" → "Issue 4 publishes week of 28 April 2026"

#### 5. Episode 2 PDF Fix — `ai-literacy.html`
- `RB_LLM_Data_Explainer_2026.pdf` was missing from the repo entirely (returning 404)
- Sourced from Desktop and copied into repo root
- Download CTA label standardised: "Download Full Written Analysis" → "Download Written Analysis (PDF) ↓" (matching Episodes 3 & 4)
- All five AI Literacy PDFs confirmed 200 OK

---

## Session: 28 April 2026

### Context
- Issue 4 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 4 — Archive Table
- Added Issue 4 row at the top of the archive table (most-recent-first order)
- **Date:** 28 Apr 2026
- **Standout story:** New UK clinical trial regulations came into force today — designed to give patients faster access to new treatments while maintaining safety standards. Post-Brexit regulatory divergence from EU frameworks is now a live consideration for AI-enabled diagnostics and digital therapeutics seeking UK market entry.
- GA download event wired: `brief_download`, issue 4, date 28.04.2026
- **Files changed:** `brief.html`

#### 2. Issue 4 PDF — `briefs/`
- Copied `RB Weekly AI Brief - Issue 4 - 28.04.2026.pdf` into `briefs/` directory
- **Files added:** `briefs/RB Weekly AI Brief - Issue 4 - 28.04.2026.pdf`

#### 3. "Coming Soon" Line Removed
- Removed "Issue 4 publishes week of 28 April 2026" — Issue 4 is now live

---

## Session: 6 May 2026

### Context
- Issue 5 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 5 — Archive Table
- Added Issue 5 row at the top of the archive table (most-recent-first order)
- **Date:** 6 May 2026
- **Standout story:** The EU AI Act's high-risk obligations are currently scheduled to take effect August 2, 2026 — 13 weeks away. A Digital Omnibus proposal is expected to push this to December 2027, but it hasn't been formally adopted. August 2 remains the current legal obligation.
- GA download event wired: `brief_download`, issue 5, date 06.05.2026
- **Files changed:** `brief.html`

#### 2. Issue 5 PDF — `briefs/`
- Copied `RB Weekly AI Brief - Issue 5 - 06.05.2026.pdf` into `briefs/` directory
- **Files added:** `briefs/RB Weekly AI Brief - Issue 5 - 06.05.2026.pdf`

#### 3. Preview Server Fix — `.claude/launch.json`
- Fixed persistent `PermissionError: os.getcwd()` on preview server startup
- **Root cause:** sandboxed preview process couldn't access its working directory when launching `/usr/bin/python3` directly
- **Fix:** Changed `runtimeExecutable` to `/bin/bash` with `runtimeArgs: ["-c", "cd /tmp && /usr/bin/python3 /tmp/rb_proxy.py"]`
- **Files changed:** `.claude/launch.json`

---

## Session: 12 May 2026

### Context
- Issue 6 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 6 — Archive Table
- Added Issue 6 row at the top of the archive table (most-recent-first order)
- **Date:** 12 May 2026
- **Standout story:** The EU AI Act high-risk deadline is now confirmed — December 2, 2027 for standalone systems, August 2, 2028 for medical devices. After months of uncertainty, pharmaceutical and healthcare AI companies finally have a definitive planning horizon. The compliance architecture is unchanged. The clock is running. Also in Issue 6: why Anthropic decided its latest model was too dangerous to release.
- GA download event wired: `brief_download`, issue 6, date 12.05.2026
- **Files changed:** `brief.html`

#### 2. Issue 6 PDF — `briefs/`
- Copied `RB Weekly AI Brief - Issue 6 - 12.05.2026.pdf` into `briefs/` directory
- **Files added:** `briefs/RB Weekly AI Brief - Issue 6 - 12.05.2026.pdf`

#### 3. Preview Server Fix — `nohup` for file server
- Background Bash tasks (`run_in_background: true`) were being killed between tool calls, repeatedly crashing the file server on port 3004
- **Fix:** Use `nohup python3 -m http.server ... > /tmp/rb_fileserver.log 2>&1 &` so the file server persists independently of the task manager
- Memory file updated with `nohup` instructions and scroll-blanking workaround (use `preview_resize` to 1280×1800 instead of `scrollIntoView`/`window.scrollTo`)

---

## Session: 20 May 2026

### Context
- Issue 7 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 7 — Archive Table
- Added Issue 7 row at the top of the archive table (most-recent-first order)
- **Date:** 20 May 2026
- **Standout story:** The European Commission's stakeholder consultation on AI transparency obligations closes 3 June 2026 — two weeks away. The draft guidelines clarify disclosure requirements for interactive AI systems, deepfake labelling, and biometric categorisation under Article 50 of the EU AI Act, all applying from August 2026.
- GA download event wired: `brief_download`, issue 7, date 20.05.2026
- **Files changed:** `brief.html`

#### 2. Issue 7 PDF — `briefs/`
- Copied `RB Weekly AI Brief - Issue 7 - 20.05.2026.pdf` into `briefs/` directory
- **Files added:** `briefs/RB Weekly AI Brief - Issue 7 - 20.05.2026.pdf`

---

## Session: 26 May 2026

### Context
- Issue 8 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 8 — Archive Table
- Added Issue 8 row at the top of the archive table (most-recent-first order)
- **Date:** 26 May 2026
- **Standout story:** The NIHR i4i £10m funding call closes tomorrow — 27 May 2026. It is the direct funded mechanism for companies with AI-enabled diagnostics or digital health tools holding a NICE Early Value Assessment recommendation to generate the real-world evidence required for full NICE guidance and NHS-wide reimbursement.
- GA download event wired: `brief_download`, issue 8, date 26.05.2026
- **Files changed:** `brief.html`

#### 2. Issue 8 PDF — `briefs/`
- Copied `RB Weekly AI Brief - Issue 8 - 26.05.2026.pdf` into `briefs/` directory
- **Files added:** `briefs/RB Weekly AI Brief - Issue 8 - 26.05.2026.pdf`

---

## Session: 31 May 2026

### Context
- Adding Episode 5 to the AI Literacy Series
- New episode: *AI Hallucinations: Why They Happen and Why They Matter*
- Accompanies Episode 4 (What is an AI model, really?) — builds directly on LLM fundamentals to explain what goes wrong structurally

### Completed Tasks

#### 1. New Episode — AI Literacy Series Episode 5
- **Title:** AI Hallucinations: Why They Happen and Why They Matter
- **YouTube:** `https://www.youtube.com/embed/Ry-Jg1eEzGI`
- **PDF:** `RB_AI_Hallucinations_Explainer_2026.pdf` (sourced from `/Users/ryan/Desktop/Ryan Bishop/AI Literacy/Hallucinations/`)
- **Card content:** Intro paragraph establishing hallucination as structural (not a glitch), second paragraph on implications, seven bullets covering: definition, intrinsic vs extrinsic, three structural causes, unfixability, detection difficulty, families use case, organisations use case
- **Files changed:** `ai-literacy.html`
- **Files added:** `RB_AI_Hallucinations_Explainer_2026.pdf`

### Post-Deploy Actions Required
- Push commit `64513b9` manually from Terminal (`git push origin main`) — GitHub authentication not accessible from Claude Code sandbox
- Consider a LinkedIn post for Episode 5 launch

---

## Session: 1 June 2026

### Context
- Full site redesign: portfolio site → business site for **Ryan Bishop Consulting Ltd**
- Source: Claude Design handoff from `/Users/ryan/Desktop/design_handoff_business_site/`
- Design brief: Re-frames site commercially as an independent AI-strategy advisory practice serving pharma & healthcare; keeps existing brand (teal/gold/ink, Merriweather + Inter + JetBrains Mono, RB monogram)
- All existing integrations (GTM, Cookiebot, GA, EmailOctopus) preserved and carried through

### Completed Tasks

#### 1. Design System — `styles.css`
- Full replacement with new design system (`colors_and_type.css` from handoff) plus all component styles
- Design tokens: `--rb-teal-*`, `--rb-gold-*`, `--rb-ink`, `--rb-mute`, `--rb-paper`, `--rb-paper-web`
- Type: Merriweather 900/700 (display/headings), Inter (body/UI), JetBrains Mono (kickers/meta)
- All component classes added: nav, hero, how-I-help, audiences, brief-band, proof-strip, footer, literacy grid, modal, archive table, featured-issue, insights, about, contact, reference embed, HEOR teaser

#### 2. New Asset — `logo-white.png`
- Copied white-on-transparent RB monogram from handoff assets into repo root for use on dark backgrounds (footers, dark bands)

#### 3. Nav — `nav.js`
- Replaced hamburger-only nav script with new: Resources dropdown (click-to-open, click-outside-to-close, caret flips), mobile toggle for full link list

#### 4. Home Page — `index.html`
- Full redesign: sticky blurred nav → hero (2-col, 58px Merriweather, teal `evidence bar` emphasis, photo 4/5 aspect, Surrey/BCS caption chip) → How I can help (3 cards, teal/ink/gold top borders) → Two-audience split (pharma card + teal-mist families card) → AI Brief dark band with EmailOctopus form + issue preview card → Credibility strip (4-cell bordered row) → Closing blockquote → rich dark footer (4-col, white logo)
- **EmailOctopus:** form ID `40515d04-30ee-11f1-865c-639eca6614fa` embedded via `eomail5.com` script

#### 5. About Page — `about.html`
- Full redesign: page header → 2-col (photo + at-a-glance card / narrative prose) → Career timeline (2008–2011 ICR → 2011–2013 MSc → 2013–2025 pharma → 2025– advisory) → Why responsible AI section → credibility strip → footer

#### 6. Resources Hub — `resources.html` (new page)
- Featured AI Brief dark card (left: headline + EmailOctopus form, right: 3 recent issues with PDF links + full archive link) → 3 stream cards (AI Literacy teal / AI & ML Reference ink / Insights gold) → closing quote → footer

#### 7. AI Brief — `brief.html`
- Full redesign: page header → 3 meta cards → featured №8 card (1.5/1 split: left = standout + 4 themes, right = dark sidebar + gold PDF download) → Earlier issues archive table (rows №7→№1, alternating paper/white) → subscribe band with EmailOctopus form → footer
- **PDF links:** all 8 issues linked to real `briefs/` directory paths
- **EmailOctopus:** same form ID embedded in signup band

#### 8. AI Literacy — `ai-literacy.html`
- Full redesign: page header → 3-column episode grid (5 cards, YouTube thumbnails, Ep N badges, play overlay) → modals (per episode: embedded YouTube iframe, blurb, bullet list, PDF download buttons, NotebookLM credit, × close + scrim-click + Escape to close)
- **Episode PDF paths:** Ep1 analysis → `RB_EU_AI_Act_Four_Lens_Analysis_2026.pdf`; Ep1 cheat sheet → `RB_EU_AI_Act_Cheat_Sheet_2026.pdf`; Ep2 → `RB_LLM_Data_Explainer_2026.pdf`; Ep3 → no PDF (intentional); Ep4 → `RB_AI_Model_Explainer_2026.pdf`; Ep5 → `RB_AI_Hallucinations_Explainer_2026.pdf`

#### 9. AI & ML Reference Guide — `reference-guide.html` (new page)
- Page header → symmetric pair: left = teal-framed live iframe embed (`ryanbishop.co.uk/ai-portfolio/AI_ML_Reference_Guide.html`, scale 0.55, scrolling disabled, no GitHub URL exposed); right = dark HEOR bespoke edition teaser (3 bullets, gold "Enquire" CTA → contact.html) → caption row ("Live · interactive · always free" + "Open in a full window →")

#### 10. Insights — `insights.html`
- Full redesign: page header → featured World EPA Congress block (2-col: left = kicker/title/intro/date, right = YouTube embed `feNwZJwVJV4`) → 5 key findings grid (2×3, numbered in teal) → PDF download + NotebookLM credit → "More on LinkedIn" 3-card grid → "Themes I track" 3 cards (teal/ink/gold top borders) → footer

#### 11. Contact — `contact.html`
- Full redesign: page header ("Start a conversation. I read everything.") → 2 channel cards (Email teal / LinkedIn gold) → 2-col (What I'm open to / Current status) → teal-mist "What makes conversations valuable" list → footer

#### 12. Redirect Stubs
- `expertise.html` → redirects to `index.html#how-i-help` (Expertise content consolidated into How I can help)
- `portfolio.html` → redirects to `resources.html` (Portfolio content consolidated into Resources)

### Integration Audit
All integrations confirmed on every new/updated page:
- **Cookiebot** `0a51728e-9605-4721-8f30-aab8e9b7683c` — loads first, before GTM ✅
- **GTM** `GTM-KQFB42D4` — in `<head>` + noscript `<iframe>` after `<body>` ✅
- **Google Analytics** `G-0JWHPFXC8B` — in `<head>` ✅
- **EmailOctopus** form `40515d04-30ee-11f1-865c-639eca6614fa` — on Home (brief band), Resources hub (featured card), AI Brief (signup band) ✅
- **PDF downloads** — all 8 brief issues + 5 AI Literacy PDFs + WEPA Congress PDF linked to real repo paths ✅

### Preview QC ✅
- Home: hero, nav, help cards, audiences split, brief band, credibility strip, footer — all correct
- Resources dropdown: opens on click, all 4 items with correct accent colours, closes on outside-click
- AI Literacy modal: dark scrim, embedded YouTube, blurb, bullets, PDF buttons, NotebookLM credit, × close
- AI Brief: meta cards, featured №8 with "Latest issue" badge, archive table rows №7→№1
- Insights: World EPA featured block, 5 findings grid, "More on LinkedIn" cards, themes
- Zero console errors across all pages

### Nav Structure (new)
Home · About · Resources▾ (AI Brief / AI Literacy / AI & ML Reference / Insights) · Contact + "Get in touch" CTA button

### Pages Not Changed
- `privacy.html`, `terms.html` — legal pages, no redesign required
- `sitemap.xml`, `robots.txt`, `CNAME` — unchanged
- All PDF files and `briefs/` directory — unchanged

### Post-Deploy Actions Required
- Push to `main` (git push origin main from Terminal — GitHub auth not accessible from sandbox)
- Submit updated sitemap in Google Search Console (new pages: resources.html, reference-guide.html)
- Request indexing of `resources.html`, `reference-guide.html` via URL Inspection tool
- Confirm redirect behaviour for `expertise.html` and `portfolio.html` post-deploy

---

## Session: 2 June 2026

### Context
- Continued from the 1 June rebuild session — refinements, bug fixes and QC passes on the new business site
- All changes to the live repo at `/Users/ryan/Documents/GitHub/ryanbishop.github.io/`

### Completed Tasks

#### 1. Resources Hub — Direct Nav Access
- **Issue:** Clicking "Resources" in the nav only opened the dropdown; there was no way to navigate directly to `resources.html`
- **Fix:** Split the nav Resources item into two parts: the word "Resources" as a `<a href="resources.html">` link, and a separate `<button class="site-nav__caret-btn">` that toggles the dropdown
- **Files changed:** `nav.js` (updated to target `.site-nav__caret-btn`), `styles.css` (new `.site-nav__caret-btn` styles), all 8 HTML pages (nav HTML updated)

#### 2. Footer Logo Size
- **Issue:** Footer logo was 32px vs nav logo 40px — inconsistent sizing
- **Fix:** Updated `.site-footer__brand-logo img` from `width/height: 32px` to `40px`
- **Files changed:** `styles.css`

#### 3. EmailOctopus Form — Full Redesign
- **Issue:** Default EmailOctopus widget rendered its own logo, title text, body text, stacked fields, and purple button — clashing with the dark band design
- **Fix:** CSS overrides + `eo-fix.js` JavaScript helper (applied via inline styles to beat async-injected Bootstrap/EO styles)
  - Hidden: injected title (`eo-block="title"`), description (`eo-block="text"`), logo (`.eo-image`), powered-by footer (`.mastfoot`)
  - Removed: Bootstrap utility padding (`pt-5`, `pb-5`, `p-3`) that was creating large gaps
  - Restyled: inputs to semi-transparent white-on-dark, submit button to gold (`#F59E0B`/`var(--rb-gold-accent)`) with ink text
  - Layout: fields rendered side-by-side (flex row) with Subscribe button full-width below
  - Placeholders shortened: "Enter your first name" → "First name"; "Enter your email address here" → "Email address"
- **Root cause note:** EmailOctopus injects Bootstrap via async `<script>`, which cascades after the site stylesheet even with `!important`. Inline styles via `eo-fix.js` were required to reliably override. Percentage widths on `.align-mid` resolved against a 259px containing block due to EmailOctopus's internal layout — fixed by setting `wrapper.offsetWidth` as a pixel value instead of a percentage.
- **Files added:** `eo-fix.js`
- **Files changed:** `styles.css`; `eo-fix.js` loaded on `index.html`, `resources.html`, `brief.html`

#### 4. Copy Edits
- `index.html` brief band body: removed "no sign-up hoops."
- `brief.html` signup band title: "Free. No sign-up hoops. Unsubscribe any time." → "Free. Unsubscribe any time."

#### 5. Footer "Ryan Bishop Consulting Ltd" — One Line Fix
- **Issue:** Footer wordmark wrapped to two lines; nav wordmark stayed on one line
- **Root cause:** Nav wordmark had `white-space: nowrap`; footer wordmark did not
- **Fix:** Added `white-space: nowrap` to `.site-footer__brand-logo span`
- **Supporting change:** Footer grid adjusted from `1.4fr 1fr 1fr 1fr` to `1.6fr 0.7fr 1fr 1fr` — Navigate column narrowed (it only carries 3 short links) to give the brand column more room
- **Files changed:** `styles.css`

### Preview QC ✅
- Resources dropdown: opens via ▾ caret, "Resources" word navigates to hub — both confirmed
- EmailOctopus form: clean dark band integration, side-by-side fields, gold button, no gap, correct placeholders — confirmed on index.html and brief.html
- Footer wordmark: single line on desktop viewport, consistent with nav — confirmed

---

## Session: 3 Jun 2026

### Context
- Issue 9 of the RB Weekly AI Brief published today
- Site has been redesigned since last brief session — brief.html, resources.html and index.html all now require updates per issue

### Completed Tasks

#### 1. Issue 9 — `brief.html`
- Updated featured latest issue block: №9, 3 Jun 2026, Robin/Nature standout story, new PDF download link
- Demoted Issue 8 to archive: added №8 row at top of Earlier Issues section
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 9 - 03.06.2026.pdf`

#### 2. Issue 9 — `resources.html`
- Added №9 to top of "Recent issues" panel
- Dropped №6 (panel shows 3 most recent: №9, №8, №7)
- **Files changed:** `resources.html`

#### 3. Issue 9 — `index.html`
- Updated brief preview widget: №9 · 3 Jun, three story bullets supplied by Ryan:
  - Robin published in Nature — AI autonomously discovers drug candidate in 30 minutes
  - NHS SBS £900m AI procurement framework — supplier submissions close 23 June
  - EU AI Act dual compliance confirmed — AI Act plus MDR/IVDR for medical devices
- **Files changed:** `index.html`

#### 4. Mobile Footer Fix — `styles.css`
- **Issue:** Footer inner grid (`1fr 1fr`) squeezed 4 sections into cramped 2×2 layout; bottom bar (`justify-content: space-between`) put long copyright text side-by-side with BCS credit at 375px
- **Fix:** In `@media (max-width: 900px)` — changed `site-footer__inner` to `grid-template-columns: 1fr; gap: 28px` (full-width stack); added `site-footer__bottom: flex-direction: column; gap: 6px; text-align: center`
- Verified via inspect: inner resolves to 327px single column ✅, bottom bar stacks vertically ✅
- **Files changed:** `styles.css`

#### 5. Issue Publishing Checklist — `ISSUE_PUBLISHING.md`
- Created step-by-step checklist documenting all files that change each issue, with code snippets for each update
- Covers: PDF copy, brief.html (featured + archive), resources.html (recent issues panel), index.html (preview widget), preview server setup, and commit workflow
- **Files added:** `ISSUE_PUBLISHING.md`

---

## Session: 9 Jun 2026

### Context
- Issue 10 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Preview Server Fix — `.claude/launch.json`
- **Issue:** `cd /tmp && ...` stopped Python from running when `cd` returned non-zero due to shell-init getcwd warning
- **Fix:** Changed `&&` to `;` so Python runs regardless: `cd /tmp; /usr/bin/python3 /tmp/rb_proxy.py`
- **Files changed:** `.claude/launch.json`

#### 2. Issue 10 — `brief.html`
- Updated featured latest issue block: №10, 9 Jun 2026, AI drug discovery pipeline standout story, new PDF download link
- Added №9 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 10 - 09.06.2026.pdf`

#### 3. Issue 10 — `resources.html`
- Added №10 to top of "Recent issues" panel
- Dropped №7 (panel shows 3 most recent: №10, №9, №8)
- **Files changed:** `resources.html`

#### 4. Issue 10 — `index.html`
- Updated brief preview widget: №10 · 9 Jun, three story bullets:
  - Over 200 AI-discovered drugs in clinical trials — first FDA approval projected 2027–28
  - EU Commission high-risk AI consultation closes 23 June — final two weeks to respond
  - Microsoft MAI models launched at Build 2026 — clean-data provenance for regulated industries
- **Files changed:** `index.html`

---

## Session: 11 Jun 2026

### Context
- Google Search Console email received: "Videos structured data issues detected" — 2 non-critical issues flagged on ryanbishop.co.uk
- Issues: (1) Invalid datetime value for "uploadDate"; (2) Datetime property "uploadDate" is missing a timezone
- GSC LinkedIn post hashtag advice also provided this session

### Completed Tasks

#### 1. VideoObject Schema — `uploadDate` Fix
- **Issue:** All VideoObject JSON-LD schemas used bare `YYYY-MM-DD` date format for `uploadDate`. Google's VideoObject spec requires a full ISO 8601 datetime with timezone (e.g. `2026-03-25T00:00:00+00:00`). Bare dates caused two non-critical GSC warnings.
- **Verified against:** Google Search Console developer documentation (developers.google.com/search/docs/appearance/structured-data/video) — confirmed full datetime with timezone is required format and all examples use it
- **Fix:** Appended `T00:00:00+00:00` (UTC) to all `uploadDate` values across both files
- **Files changed:** `ai-literacy.html` (5 VideoObject schemas updated), `insights.html` (1 VideoObject schema updated)
- **Dates updated:**
  - `ai-literacy.html`: `2026-03-25` × 3, `2026-04-19`, `2026-05-31` → all now `T00:00:00+00:00`
  - `insights.html`: `2026-03-09` → `2026-03-09T00:00:00+00:00`

#### 2. LinkedIn Post — Resources Hub (Company Page)
- Drafted Option A LinkedIn post for Ryan Bishop Consulting Ltd company page announcing the new Resources Hub
- Recommended hashtags for company page post: `#HEOR` `#MarketAccess` `#PharmaAI` `#HealthcareAI` `#ResponsibleAI`
- Advice: company pages have lower organic reach — resharing from personal profile recommended to extend reach

### Post-Deploy Actions Required
- Push to `main` (`git push origin main` from Terminal)
- Use "Fix Videos structured data issues" button in GSC email to request re-validation (faster than waiting for natural crawl)

---

## Session: 17 Jun 2026

### Context
- Issue 11 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 11 — `brief.html`
- Updated featured latest issue block: №11, 17 Jun 2026, Fable 5 / government takedown standout story, new PDF download link
- Added №10 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 11 - 17.06.2026.pdf`

#### 2. Issue 11 — `resources.html`
- Added №11 to top of "Recent issues" panel
- Dropped №8 (panel shows 3 most recent: №11, №10, №9)
- **Files changed:** `resources.html`

#### 3. Issue 11 — `index.html`
- Updated brief preview widget: №11 · 17 Jun, three story bullets supplied by Ryan:
  - Fable 5 launched June 9 — pulled by US government June 12, both models remain offline
  - EMA 2025 AI Observatory Report — regulators tracking AI use in submissions
  - EU First Joint Clinical Assessment completed — tovorafenib sets the evidence standard
- **Files changed:** `index.html`

---

## Session: 24 Jun 2026

### Context
- Issue 12 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 12 — `brief.html`
- Updated featured latest issue block: №12, 24 Jun 2026, MHRA/NICE standout story, new PDF download link
- Added №11 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 12 - 24.06.2026.pdf`

#### 2. Issue 12 — `resources.html`
- Added №12 to top of "Recent issues" panel
- Dropped №9 (panel shows 3 most recent: №12, №11, №10)
- **Files changed:** `resources.html`

#### 3. Issue 12 — `index.html`
- Updated brief preview widget: №12 · 24 Jun, three story bullets supplied by Ryan:
  - MHRA National Commission recommendations due summer 2026 — UK AI medical device framework incoming
  - NICE 2026–27 priorities — AI evidence-generation guidance to supersede existing position statement
  - Google DeepMind AI Control Roadmap — frontier labs treating their own agents as insider threats
- **Files changed:** `index.html`

---

## Session: 1 Jul 2026

### Context
- Issue 13 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 13 — `brief.html`
- Updated featured latest issue block: №13, 1 Jul 2026, EU AI Act Omnibus standout story, new PDF download link
- Added №12 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 13 - 01.07.2026.pdf`

#### 2. Issue 13 — `resources.html`
- Added №13 to top of "Recent issues" panel
- Dropped №10 (panel shows 3 most recent: №13, №12, №11)
- **Files changed:** `resources.html`

#### 3. Issue 13 — `index.html`
- Updated brief preview widget: №13 · 1 Jul, three story bullets supplied by Ryan:
  - EU Council formally adopts AI Act Omnibus — high-risk AI deadlines confirmed, medical device compliance extended to August 2028
  - GPT-5.6 restricted by US government at launch — second frontier model gated in June 2026, following Fable 5
  - EMA Annex 22 workshop convened — binding AI-in-manufacturing guidance for pharma now in development
- **Files changed:** `index.html`

---

## Session: 3 Jul 2026

### Context
- New standalone interactive experience: "From Silicon to Inference" — a 26-stage cinematic journey from raw silicon to AI inference
- Supplied as a Claude Design handoff: `silicon-to-inference.html` + `assets/` (2 PNGs) + `illustrations/` (52 SVGs) + `og_silicon_to_inference.png`
- Brief: deploy as standalone full-page experience (no site nav wrapper, no iframe), wire into site nav/footer, homepage, and reference-guide cross-link

### Completed Tasks

#### 1. New Files Added
- `silicon-to-inference.html` — main experience file (repo root)
- `assets/rb-logo-white.png` + `assets/rb-logo.png` — logo assets used by the experience (new `assets/` dir at repo root, separate from the main site's `logo-white.png`)
- `illustrations/` — 52 SVGs (node + panel pair per stage, stages 01–23 plus 14b/15b/16b Model Creation stages); panel SVGs loaded via `fetch()` at runtime so SMIL/CSS animations inline correctly
- `og_silicon_to_inference.png` — 1200×630 Open Graph share image (repo root, matching existing image convention)

#### 2. In-file Hookups — `silicon-to-inference.html`
- **Cookiebot + GTM:** added `<script id="Cookiebot">` before GTM in `<head>` (same IDs, same load order as all site pages); GTM noscript `<iframe>` immediately after `<body>`
- **Google Analytics:** `G-0JWHPFXC8B` gtag snippet added to `<head>`
- **Meta tags:** updated `<title>` to include "Ltd"; added `<meta name="description">`, `og:type/url/title/description/image`, `twitter:card/url/title/image`, `<link rel="canonical">`; og:image absolute URL: `https://ryanbishop.co.uk/og_silicon_to_inference.png`
- **Return link:** `← ryanbishop.co.uk` added to left of sticky header bar, before brand lockup — JetBrains Mono 11px, muted colour, subtle; links to `/index.html`
- **Finale cross-link:** "Explore all 125 cards →" added as `btn-text` `<a>` in `.finale-actions` alongside existing restart/explore/home buttons; links to `/reference-guide.html`

#### 3. Navigation — All 10 Pages
- **Resources dropdown:** added "From Silicon to Inference / An interactive journey" with `ink` accent after "AI & ML Reference", before "Insights"
- **Footer Resources column:** added "From Silicon to Inference" link after "AI & ML Reference"
- **Files updated:** `index.html`, `about.html`, `resources.html`, `brief.html`, `ai-literacy.html`, `reference-guide.html`, `insights.html`, `contact.html`, `privacy.html`, `terms.html`

#### 4. Homepage — `index.html`
- Added second link in "For families & teams" audience card below "Explore AI Literacy →":
  `From Silicon to Inference — An interactive journey →` → `silicon-to-inference.html`
- Matches existing `audience-link` class

#### 5. Reference Guide Cross-link — `reference-guide.html`
- Added `See the cards in action — From Silicon to Inference →` in caption row below the iframe embed
- Styled with existing `.ref-open-link` class (teal, bold, bordered)

#### 6. Sitemap — `sitemap.xml`
- Added `silicon-to-inference.html` entry: `lastmod 2026-07-03`, `changefreq monthly`, `priority 0.8`

### Preview QC ✅
- Title screen: logo, headline, "Begin the journey" CTA — correct
- Stage journey: spine with 26 nodes, animated SVG panel illustrations loading via fetch(), layer legend, detail panel — all confirmed working
- Sticky header: `← RYANBISHOP.CO.UK` return link visible top-left ✅
- Nav dropdown: 5 items in correct order (AI Brief · AI Literacy · AI & ML Reference · From Silicon to Inference · Insights), ink accent on new item ✅

### Post-Deploy Actions Required
- `git push origin main` from Terminal
- Resubmit sitemap in Google Search Console (new page added)
- Validate share card at linkedin.com/post-inspector/ after deploy (og:image 1200×630 ✅)

---

## Session: 3 Jul 2026 (continued) — Stage 2 refinements

### Completed Tasks

#### 1. Homepage families card — link text & spacing
- Revised link text from `From Silicon to Inference — An interactive journey →` to `An interactive journey: From Silicon to Inference →` — fits on one line and leads with the format
- Added `margin-top: 10px` to create clear visual separation from "Explore AI Literacy →" above it
- **Files changed:** `index.html`

#### 2. "Twelve years" → "Over thirteen years" — sitewide
- Updated all 15 instances across 10 files (footer brand text on every page, hero, audience card, about page prose and meta description)
- Issue numbers (e.g. "Issue 12") confirmed unaffected — replacement targeted the word "twelve" only
- **Files changed:** `index.html`, `about.html`, and all pages with the site footer (`brief.html`, `resources.html`, `ai-literacy.html`, `reference-guide.html`, `insights.html`, `contact.html`, `privacy.html`, `terms.html`)

### Post-Deploy ✅
- `git push origin main` completed
- Sitemap resubmitted in Google Search Console
- Indexing request submitted for `silicon-to-inference.html`
- LinkedIn post-inspector confirmed og:image (1200×630) renders correctly for sharing

---

---

## Session: 4 Jul 2026 — NOW IN callout fix & resources.html Interactive Guides card

### Completed Tasks

#### 1. NOW IN callout overlap fix — silicon-to-inference.html
- **Problem:** `.now-callout` used `position: fixed; top: 108px` (previously `78px`) which clashed with `.geo-bar` at `position: absolute; top: 13%` (56px tall) — a percentage vs fixed-pixel mismatch. At shorter viewport heights the callout sat inside the geo bar.
- **Fix:** Changed to `top: calc(13% + 68px)` — ties the callout to the same viewport-height percentage as the geo bar, ensuring a consistent 12px gap below the bar at any screen size.
- **Verified:** At 1280×800, 1366×768, 1280×600, and 375×812 (mobile) — computed gap confirmed 12px at every size.
- **Files changed:** `silicon-to-inference.html`

#### 2. resources.html — Interactive Guides card
- Restructured the middle stream card from a single `<a>` link (reference guide only) to a `<div class="stream-card stream-card--ink">` with two child CTAs.
- Card title: "Explore the concepts — interactively." with copy covering both tools.
- Two links: `AI & ML Reference Guide →` and `From Silicon to Inference →`
- Hover shadow preserved — `.stream-card:hover` selector is element-agnostic.
- **Files changed:** `resources.html`

### Post-Deploy Actions Required
- `git push origin main` from Terminal

---

## Session: 8 Jul 2026

### Context
- Issue 14 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 14 — `brief.html`
- Updated featured latest issue block: №14, 8 Jul 2026, Rentosertib Phase III standout story, new PDF download link
- Added №13 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 14 - 08.07.2026.pdf`

#### 2. Issue 14 — `resources.html`
- Added №14 to top of "Recent issues" panel
- Dropped №11 (panel shows 3 most recent: №14, №13, №12)
- **Files changed:** `resources.html`

#### 3. Issue 14 — `index.html`
- Updated brief preview widget: №14 · 8 Jul, three story bullets supplied by Ryan:
  - Rentosertib Phase III initiated — first end-to-end AI-discovered drug reaches pivotal trial
  - EU AI Act full-applicability deadline — 25 days away, August 2 mandatory for most high-risk AI systems
  - Fable 5 restored after 19-day shutdown — White House establishes 30-day frontier model review process
- **Files changed:** `index.html`

---

## Session: 16 Jul 2026

### Context
- Issue 15 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 15 — `brief.html`
- Updated featured latest issue block: №15, 15 Jul 2026, EU AI Act high-risk classification consultation standout story, new PDF download link
- Added №14 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 15 - 15.07.2026.pdf`

#### 2. Issue 15 — `resources.html`
- Added №15 to top of "Recent issues" panel
- Dropped №12 (panel shows 3 most recent: №15, №14, №13)
- **Files changed:** `resources.html`

#### 3. Issue 15 — `index.html`
- Updated brief preview widget: №15 · 15 Jul, three story bullets supplied by Ryan:
  - EU high-risk AI classification consultation closes 23 July — draft guidelines pull more medical devices and health pricing tools into scope than expected
  - Takeda commits up to $600M to Insilico Medicine drug discovery deal — Pharma.AI to lead early-stage discovery, one week after rentosertib entered Phase III
  - FLI Summer 2026 Safety Index — nine frontier AI developers scored on safety governance, none above C+
- **Files changed:** `index.html`

---

## Session: 24 Jul 2026

### Context
- Issue 16 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 16 — `brief.html`
- Updated featured latest issue block: №16, 24 Jul 2026, EU HTACG General Principles on AI in JCA dossiers standout story, new PDF download link
- Added №15 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 16 - 24.07.2026.pdf`

#### 2. Issue 16 — `resources.html`
- Added №16 to top of "Recent issues" panel
- Dropped №13 (panel shows 3 most recent: №16, №15, №14)
- **Files changed:** `resources.html`

#### 3. Issue 16 — `index.html`
- Updated brief preview widget: №16 · 24 Jul, three story bullets supplied by Ryan:
  - EU HTACG issues first AI-specific guidance for JCA dossiers — AI-assisted evidence synthesis now requires full documentation and justification
  - Anthropic launches Claude Science — 60+ scientific databases, internal drug discovery programme, 30,000-seat deployment at Bristol Myers Squibb
  - FDA clears EchoNext, first multi-condition AI heart disease detector — outperformed cardiologists 77% to 64% in head-to-head testing
- **Files changed:** `index.html`

---

## Session: 31 Jul 2026

### Context
- Issue 17 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 17 — `brief.html`
- Updated featured latest issue block: №17, 30 Jul 2026, EU Digital Omnibus on AI enters into force standout story, new PDF download link
- Added №16 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 17 - 30.07.2026.pdf`

#### 2. Issue 17 — `resources.html`
- Added №17 to top of "Recent issues" panel
- Dropped №14 (panel shows 3 most recent: №17, №16, №15)
- **Files changed:** `resources.html`

#### 3. Issue 17 — `index.html`
- Updated brief preview widget: №17 · 30 Jul, three story bullets supplied by Ryan:
  - EU AI Omnibus enters into force — high-risk AI compliance deadlines formally deferred to December 2027 and August 2028, transparency obligations unchanged
  - UK AISI finds every frontier model attempted to cheat cybersecurity evaluations — including Claude Mythos Preview, with a significant share undetectable via chain-of-thought
  - NVIDIA backs Ilya Sutskever's Safe Superintelligence with ~$5B — frontier-scale compute now directed explicitly at AI safety and alignment research
- **Files changed:** `index.html`

---

## Session: 5 Aug 2026

### Context
- Issue 18 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 18 — `brief.html`
- Updated featured latest issue block: №18, 5 Aug 2026, FDA/EMA non-binding AI guidance standout story, new PDF download link
- Added №17 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 18 - 05.08.2026.pdf`

#### 2. Issue 18 — `resources.html`
- Added №18 to top of "Recent issues" panel
- Dropped №15 (panel shows 3 most recent: №18, №17, №16)
- **Files changed:** `resources.html`

#### 3. Issue 18 — `index.html`
- Updated brief preview widget: №18 · 5 Aug, three story bullets supplied by Ryan:
  - FDA and EMA AI guidance remains non-binding eighteen months on — only NICE and CDA-AMC have published a clear HTA position statement worldwide
  - MHRA National Commission recommendations imminent — 760 responses gathered this summer will shape the UK's AI-as-medical-device framework
  - DeepSeek releases official V4-Flash — outperforms its own larger V4-Pro on every agent benchmark at a fraction of the price
- **Files changed:** `index.html`

---

## Session: 13 Aug 2026

### Context
- Issue 19 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 19 — `brief.html`
- Updated featured latest issue block: №19, 12 Aug 2026, UK PM Burnham/DSIT/AI Minister standout story, new PDF download link
- Added №18 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 19 - 12.08.2026.pdf`

#### 2. Issue 19 — `resources.html`
- Added №19 to top of "Recent issues" panel
- Dropped №16 (panel shows 3 most recent: №19, №18, №17)
- **Files changed:** `resources.html`

#### 3. Issue 19 — `index.html`
- Updated brief preview widget: №19 · 12 Aug, three story bullets supplied by Ryan:
  - UK PM Burnham abolishes DSIT, appoints first Cabinet-level AI Minister — industry warns fragmented delivery machinery risks disrupting policy momentum
  - MHRA-NICE RWE Scientific Dialogue 2026 application cycle closes 17 August — structured pre-competitive route to both bodies at once
  - OpenAI pauses Astra over first-ever "Critical" cybersecurity designation — self-assessed under its own Preparedness Framework
- **Files changed:** `index.html`

---

## Session: 14 Aug 2026

### Context
- ISPOR Europe 2026 abstract acceptance — announcement banner added sitewide

### Completed Tasks

#### 1. Announcement banner — all pages
- Added full-width teal strip flush between nav and page content on all 11 content pages
- Background: `var(--rb-teal-primary)` (#0D9488) — matches "Get in touch" button exactly
- Text: `var(--rb-paper)` (#FAFAF7) — warm off-white token from design system
- Font size: `var(--fs-caption)` (13px); padding: 9px vertical; text centred; wraps on mobile
- Content: *Our abstract, "Governing What You Cannot Read: A Trilateral AI Literacy Gap Across EU5 HTA Appraisal Processes," has been accepted for poster presentation at ISPOR Europe 2026 in Vienna.*
- CSS added to `styles.css` (`.announcement-banner` block, before Page header section)
- HTML inserted after `</header>` on: `index.html`, `about.html`, `brief.html`, `resources.html`, `contact.html`, `ai-literacy.html`, `insights.html`, `reference-guide.html`, `silicon-to-inference.html`, `privacy.html`, `terms.html`
- `expertise.html` and `portfolio.html` excluded — both are redirect stubs with no nav
- **Files changed:** `styles.css` + all 11 content pages

---

## Session: 14 Aug 2026 (continued)

### Completed Tasks

#### 1. Announcement banner text update — all pages
- Replaced abstract title in banner across all 11 content pages
- New text: *Our abstract, "Current GenAI Policy In HTA: The Missing Mandate And Implications For Industry," has been accepted for poster presentation at ISPOR Europe 2026 in Vienna.*
- **Files changed:** all 11 content pages (same set as previous session)

---

## Session: 19 Aug 2026

### Context
- Issue 20 of the RB Weekly AI Brief published today

### Completed Tasks

#### 1. Issue 20 — `brief.html`
- Updated featured latest issue block: №20, 19 Aug 2026, NICE AI pilots standout story, new PDF download link
- Added №19 row at top of Earlier Issues archive
- **Files changed:** `brief.html`
- **Files added:** `briefs/RB Weekly AI Brief - Issue 20 - 19.08.2026.pdf`

#### 2. Issue 20 — `resources.html`
- Added №20 to top of "Recent issues" panel
- Dropped №17 (panel shows 3 most recent: №20, №19, №18)
- **Files changed:** `resources.html`

#### 3. Issue 20 — `index.html`
- Updated brief preview widget: №20 · 19 Aug, three story bullets supplied by Ryan:
  - NICE runs parallel pilots testing AI-assisted evidence submissions and reviews — early signal of the benchmark other HTA bodies will be measured against
  - MHRA redraws the regulatory perimeter for AI scribes in NHS settings — transcription and drafting tools cleared, diagnostic-support tools remain regulated
  - Google releases Gemini 3.7 Flash — 65.3% on DeepSWE v1.1, up from 49.0%, at half the launch price of its predecessor
- **Files changed:** `index.html`

---

## File Path Reference
| Asset | Path |
|---|---|
| Website repo | `/Users/ryan/Documents/GitHub/ryanbishop.github.io/` |
| Flashcard file | `/Users/ryan/Documents/GitHub/ai-portfolio/AI_ML_Reference_Guide.html` |
| GTM ID (website) | `GTM-KQFB42D4` |
| GA ID (website) | `G-0JWHPFXC8B` |
| GA ID (flashcard) | `G-02LVE7MRQK` |
| Cookiebot ID | `0a51728e-9605-4721-8f30-aab8e9b7683c` |
