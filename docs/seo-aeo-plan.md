# Imperial Custom Millwork: SEO + AEO build-out plan

Prepared by Northcrest Studio, December 18, 2026.
Goal: be the best answer on Google and in AI assistants (ChatGPT, Gemini, Perplexity, Google AI Overviews) when someone in the Okanagan looks for custom millwork, finishing carpentry or built-ins, and turn that traffic into phone calls and quote requests.

---

## 0. Decision needed before we build: naming towns

Cathy asked for "the Okanagan" only, with no towns and no Kelowna. Location ("sublocation") SEO depends on naming towns. People search "custom cabinets Kelowna" and "finish carpenter Vernon", not "millwork Okanagan".

| Option | What we build | Expected reach |
|---|---|---|
| **A. Keep "Okanagan" only** | One strong Okanagan service-area page, with no town pages. | Lowest. We miss most "[service] + [town]" searches. |
| **B. Name towns only where Imperial has real projects** (recommended) | An Okanagan hub plus one page per town with a real completed project there. | Strong, and not spammy, because each page is backed by real work. |
| **C. Every Okanagan town** | 10 or more town pages. | Risky. Pages without real local content are "doorway pages" that Google demotes. Not recommended. |

**Ask Cathy:** Is she OK naming towns? If so, which towns have they done work in? Is there a reason she avoided "Kelowna", such as not wanting to look Kelowna-only or a licensing/insurance boundary? Until she answers, everything in this plan except section 4 can go ahead.

---

## 1. What the research shows

### The client's reference site: qualityfinishing.ca
- **What it is:** a Kelowna paint-and-finishing studio run by an automotive refinisher. It isn't a full millwork shop. It overlaps with Imperial on cabinetry, doors, range hoods, mantels, floating shelves and "accent pieces".
- **Weak SEO:** five pages with the same title on each ("Custom Painting & Finishing Kelowna"). There's no page per service, no FAQ, no about page, no location pages and no blog. The gallery has no captions. Six service buttons all point to the same page.
- **Copy and terms worth borrowing:**
  - Finish types: stain, clear, paint and metallic.
  - Sheen levels: matte, satin, semi-gloss and high-gloss.
  - Colour matching.
  - Prime both sides, fill and sand, two coats plus a clear coat.
  - Hardwood vs. veneer vs. manufactured wood.
  - Range hoods, mantels and floating shelves.
  - **Only use these if Imperial actually does them** (see section 7).
- **Terms the competitor never uses** (an opening for Imperial): trim, casings, baseboards, crown moulding, wainscoting, built-ins, stairs, millwork.

### Who actually ranks for these searches in the Okanagan
- **Directories:** Houzz, BBB, Yellow Pages and Procore hold many of the top results for "millwork Kelowna", "finish carpentry Vernon" and "wine cellar Kelowna". **A complete Houzz profile and BBB listing are part of the plan, not optional.**
- **Local shops:** Mel-Tec Custom Woodwork & Design, Specialized Woodworks (Peachland), Airlie Carpentry (Summerland), Oxford Cabinetry (West Kelowna), Truwood Custom Woodworks, Westwood Fine Cabinetry, Patterson Finishing Carpentry (Vernon) and Kekuli Bay Cabinetry.
- **Niche players:** California Closets, STOR-X and Tailored Living for closets and mudrooms; "Wine Rooms of the Okanagan" for wine rooms.
- **The gap:** none of these shows deep, useful service pages with real project write-ups. Most Okanagan millwork sites are a gallery and a contact form. **The opening is depth and proof**, not volume.

### The questions people ask (Google "People also ask" and AI prompts)
These come from search results and common query patterns. Exact monthly volumes need Google Keyword Planner or Search Console data after launch (see section 8).

- **Cost**
  - "How much do custom cabinets / built-ins cost per linear foot?"
  - "Cost of a tongue-and-groove ceiling?"
  - "Faux beams vs. real beams: cost?"
  - "How much does a wine room cost?"
  - "What affects the cost of custom millwork?"
- **Definitions**
  - "What is millwork?"
  - "Millwork vs. casework vs. cabinetry?"
  - "Finish carpenter vs. cabinetmaker?"
  - "What does a finish carpenter do?"
  - "Paint-grade vs. stain-grade?"
- **Planning**
  - "How long does custom cabinetry take?"
  - "Questions to ask before hiring a cabinetmaker?"
  - "Do I approve drawings before they build?"
  - "What does the warranty cover?"
- **Choices**
  - "Custom vs. semi-custom vs. stock?"
  - "White oak vs. walnut vs. maple?"
  - "Is a built-in worth it for resale?"
  - "Real beams vs. faux beams?"
- **Local**
  - "Best finish carpenter near me"
  - "Custom closets Kelowna"
  - "Wine room builder Okanagan"
  - "Who builds custom bunk beds?"

---

## 2. How we win AI answers (AEO), not just Google

AI assistants quote pages that answer a question directly, are clearly about one business, and are backed up by other sites. For every page:

1. **Answer first.** Put the question as the heading (H2). Then give a direct answer of 40 to 60 words in the first paragraph, and the detail after it. This is the text AI Overviews and ChatGPT lift.
2. **One topic per page.** Each page targets one service or one question, with its own title, description and heading.
3. **Structured data (JSON-LD) on every page:**
   - `HomeAndConstructionBusiness` (a LocalBusiness type) with name, phone, email, `areaServed`, `foundingDate` 2003, logo and `sameAs` links to Google Business Profile, Houzz and BBB.
   - `Service` on each service page.
   - `FAQPage` on FAQ blocks. Google now shows FAQ rich results only for authority sites, but AI systems still read the markup.
   - `ImageObject` captions on project photos.
   - `BreadcrumbList`.
   - `Review`/`AggregateRating` **only from real reviews**, and never on self-hosted testimonials if Google disallows it.
4. **Consistent identity everywhere.** Same name, phone, email and service-area wording on the site, Google Business Profile, Bing Places, Apple Business Connect, Houzz, BBB and Yellow Pages. AI engines cross-check these.
5. **Bing matters.** ChatGPT search relies heavily on Bing's index. Set up Bing Webmaster Tools and Bing Places, not only Google.
6. **Proof AI can cite.** Real project write-ups (what, where, materials, the problem solved), real reviews with first names, Est. 2003, 30+ years, and the one-year warranty. **Nothing invented.**
7. **A "facts" page** (`/about/facts/`): a plain list of verifiable business facts (founded, owners' roles, services, service area, warranty, how quotes work). AI engines like clean fact sheets.
8. **`llms.txt`** at the site root, listing key pages. It's cheap to add, but don't expect much: few AI crawlers use it today.
9. **Allow AI crawlers** in `robots.txt`: GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended and ClaudeBot. Many templates block them by default.

---

## 3. Site structure (about 40 pages, every one with a reason to exist)

Every page ends with the same conversion block: the call button, the quote wizard, and service pages that open the wizard with that service already selected.

### Core pages (6)
| URL | Main search target | Notes |
|---|---|---|
| `/` | custom millwork Okanagan, finishing carpentry Okanagan | The current homepage, trimmed to link out to the deeper pages. |
| `/about/` | Imperial Custom Millwork, family-owned millwork | Full family story, Mike's craft, Est. 2003. Needs real photos of Mike and the shop if they're willing. |
| `/about/facts/` | (for AI engines) | Section 2, point 7. |
| `/process/` | how custom millwork works, design meeting | From design meeting to warranty, with what the client approves at each step (drawings, finish samples). |
| `/warranty/` | millwork warranty | What the one-year warranty covers. **Exact terms come from Cathy.** |
| `/contact/` | (conversion) | Call first, then the wizard. Map of the service area, not a street address unless Cathy wants it. |

### Service pages (hub + 10 now, plus up to 6 if confirmed)
Each about 800 to 1,200 words, written for people and not stuffed with keywords. Each includes:
- What it is.
- What Imperial builds, with real photos and captions.
- Materials and finishes they actually use.
- How the project runs.
- Cost factors, and price ranges **only if Imperial gives real numbers**.
- 4 to 6 FAQs with answers up front.
- Related projects.
- Call/quote buttons.

| URL | Main search target |
|---|---|
| `/services/` | custom millwork services (hub) |
| `/services/custom-kitchens-cabinetry/` | custom kitchen cabinets, custom cabinetry |
| `/services/bathroom-vanities/` | custom bathroom vanity, linen tower |
| `/services/wine-rooms/` | wine room builder, custom wine cellar, wine wall |
| `/services/ceilings-beams/` | wood plank ceiling, tongue and groove ceiling, ceiling beams, timber truss |
| `/services/feature-walls-panelling/` | wall panelling, wainscoting, slat wall, feature wall |
| `/services/media-walls-entertainment/` | media wall, built-in entertainment centre, pop-up TV cabinet, fireplace surround |
| `/services/built-in-beds-custom-furniture/` | custom bunk beds, built-in bed, window bench |
| `/services/closets-mudrooms/` | custom closets, walk-in closet, mudroom lockers |
| `/services/home-offices/` | built-in desk, home office cabinetry |
| `/services/sports-rooms/` | sports room / games room built-ins (publish only once there are photos) |
| `/services/finishing-carpentry/` | finish carpenter, trim, baseboards, casings, crown moulding, interior doors (**confirm they do this**) |
| `/services/stairs/` | stair finishing, stair panelling (**confirm**) |
| `/services/range-hoods/` | custom wood range hood (**confirm**) |
| `/services/mantels/` | custom fireplace mantel (**confirm**) |
| `/services/floating-shelves/` | floating shelves (**confirm**) |
| `/services/builders-designers/` | millwork subcontractor for builders, designers' millwork partner |

### Project case studies (8 to 15 to start)
`/projects/<short-name>/`, one per real project, built from the photos we already have, grouped by job. Example: the lakeside home with the pop-up TV cabinet, plank ceilings and beams. Each case study covers:
- the room and the brief;
- what was built and the materials;
- a detail worth noticing (fluting, scribing to an uneven wall, a hidden TV lift);
- the town, **if approved**;
- photos with captions;
- a client quote, **if available**.

These pages are the strongest ranking and AI-citation asset, and the competitors have none.

### Guides that answer the questions (10 to 12)
Each guide answers one cluster of questions from section 1 better than the US cost sites that rank now. Imperial's local angle is the Okanagan climate, local lead times and real examples.

| URL | Answers |
|---|---|
| `/guides/custom-millwork-cost/` | What custom millwork, cabinets and built-ins cost and what drives it. **Use Imperial's own real ranges.** Without them, cover cost factors only. Never copy US figures as if they were ours. |
| `/guides/what-is-millwork/` | Millwork vs. casework vs. cabinetry, in plain language. |
| `/guides/finish-carpenter-vs-cabinetmaker/` | Who does what, and why Imperial does both (if true). |
| `/guides/plank-ceilings-and-beams/` | Tongue and groove vs. shiplap, real vs. faux beams, whitewash vs. stain, what to expect. |
| `/guides/planning-a-wine-room/` | Glass, racking, cooling and humidity in an Okanagan home. Explain the parts Imperial does and doesn't handle (for example, cooling by others). |
| `/guides/paint-grade-vs-stain-grade/` | Wood choices and finish sheens. Uses the competitor's finishing vocabulary, accurately. |
| `/guides/choosing-wood-species/` | White oak, walnut, maple and MDF: look, cost, durability. |
| `/guides/custom-vs-semi-custom-cabinets/` | What "custom" really means. |
| `/guides/how-long-does-custom-millwork-take/` | Timeline from design meeting to install. **Needs Imperial's real lead time** (open item in the handoff). |
| `/guides/questions-to-ask-before-hiring/` | A checklist: drawings, finish samples, warranty, deposit, timeline, references. Each answered with how Imperial handles it. |
| `/guides/mudroom-planning/` | Lockers, benches, hooks, storage; what works for Okanagan families (ski and lake gear). |
| `/guides/built-ins-and-resale/` | Do built-ins add value? Answered honestly. |

### Location pages (only after the decision in section 0)
- `/okanagan/`: a service-area hub that's always allowed. It covers the whole valley, links every case study and answers "do you travel to…?".
- If Option B is approved: `/okanagan/<town>/` only for towns with real projects. Each page shows the projects there, the kinds of homes Imperial works on locally (lakefront, new builds, renos), and local FAQs. **No copy-paste pages with only the town name swapped.**

### FAQ hub
`/faq/`: every FAQ from the service pages and guides in one place, grouped by topic, with links back to the full answers.

---

## 4. Google Business Profile and listings (the biggest local lever)

1. **Google Business Profile** as a service-area business. Hide the street address if Cathy prefers. Set the service area to the approved towns or regions.
   - Primary category: "Cabinet maker" or "Carpenter". Test both; secondary categories: "Millwork shop", "Custom closet company", "Finish carpenter" if offered.
   - Add all 36+ project photos, services with descriptions, and weekly posts that link to the new case studies.
2. **Reviews:** after each job, send a text with a short review link. Reply to every review. Reviews feed Google's map ranking and AI answers. Use first names on the site, as already agreed.
3. **Bing Places** and **Apple Business Connect**, with the same details.
4. **Houzz Pro profile:** Houzz ranks top-3 for nearly every Okanagan millwork search. Upload projects with the same captions.
5. **BBB, Yellow Pages and Yelp:** same name, phone and wording.
6. **Partner links:** builders and designers Imperial works with list Imperial on their sites, and vice versa. These are the best local backlinks available.

---

## 5. Technical build

- **Convert the one-page site to a multi-page static site.** Use shared templates, for example Eleventy on Netlify, so the header, call bar and wizard live in one place. Keep the current design and animations.
- **Domain:** a real domain (for example imperialmillwork.ca, if available). Don't launch the SEO site under the northcreststudio.ca preview path.
- **Every page gets:** a unique title (under 60 characters) and meta description, one H1, a canonical tag, Open Graph tags and breadcrumbs.
- **At launch:** an XML sitemap and `robots.txt` that allows AI crawlers. Remove `noindex` and the preview banner only at launch, with your go-ahead.
- **Images:** WebP/AVIF with `srcset`, descriptive file names (`fluted-white-oak-fridge-panel.webp`), alt text and visible captions.
- **Speed:** keep Core Web Vitals green on phones. The current page is already light (no frameworks), so keep it that way.
- **Working form:** Netlify Forms sending to imperialfinishingltd@hotmail.com, with spam protection. Every submission gets an email copy.
- **Tracking:**
  - The site already logs `call_click`, `quote_open`, `quote_step` and `quote_submit` events. Connect GA4 through Tag Manager.
  - Set call clicks and form submits as conversions.
  - Optional: a call-tracking number. It must be a **dynamic** number so the business listings keep the real 403-860-5069.

---

## 6. Rollout order

| Phase | Weeks | What ships |
|---|---|---|
| 1. Foundation | 1–2 | Section 0 decision, Cathy questionnaire (section 7), domain, multi-page templates, structured data, Google Business Profile, Bing and Apple listings, Search Console and Bing Webmaster Tools, launch of home, about, process, contact, FAQ and the 10 service pages |
| 2. Proof | 3–5 | 8 to 15 project case studies, Houzz profile, review requests start, `/okanagan/` hub |
| 3. Answers | 5–8 | The 10 to 12 guides, the facts page, `llms.txt` |
| 4. Local | 8–10 | Town pages (Option B only), builder/designer partner page and links |
| 5. Ongoing | Monthly | 1 new case study and 1 guide or FAQ update a month, review requests, Search Console query review, AI answer check (section 8) |

---

## 7. What we need from Cathy (we can't write these pages without it)

We never invent content, so these answers decide what gets published.

1. **Towns:** may we name towns? Which towns have they worked in? (Section 0)
2. **Extra services:** do they do trim, baseboards, casings, crown moulding, wainscoting, interior doors, stairs, range hoods, mantels or floating shelves? (These decide pages in section 3.)
3. **Projects:** for each project in the photos: the room, the town (if allowed), what Imperial built vs. other trades, materials and wood species, the finish, and anything special. Note: the fireplace in beams-3 is still unconfirmed.
4. **Process facts:**
   - Typical lead time.
   - Do clients approve drawings and finish samples before the build?
   - Do they build in their own shop or on site?
   - Deposit terms, if she's happy to publish them.
5. **Warranty:** what the one-year warranty covers and excludes.
6. **Pricing:** any ranges she's comfortable publishing (for example, "most vanities land between $X and $Y"). Optional, but cost pages perform much better with real numbers.
7. **People:** may we name and photograph Mike (and Cathy) on the about page? Any trade tickets or training to mention? **Only real ones.**
8. **Reviews:** the reviews she's collecting, plus permission to ask past clients for Google reviews.
9. **Builders and designers** they work with who'd swap links.
10. **Logo:** as flagged in the handoff, the helmet logo carries trademark risk. That risk grows as the site gets more visible in search and on Google Business Profile. Worth raising again before a broad push.

---

## 8. Measuring it

- **Google Search Console and Bing Webmaster Tools:** impressions, clicks and queries per page. After 60 to 90 days, read the real queries and write new FAQs and guides from them.
- **GA4:** calls and quote submits by page. The wizard's step events show where people drop off.
- **Google Business Profile insights:** calls, direction requests and searches.
- **AI visibility check, monthly:** ask ChatGPT, Perplexity, Gemini and Google (AI Overviews) 10 fixed prompts and record whether Imperial is named or cited. Examples:
  - "best custom millwork company in the Okanagan"
  - "who builds custom wine rooms in the Okanagan"
  - "finish carpenter for a lake house in the Okanagan"
  - "how much does a custom vanity cost in BC"
- **Targets for the first 6 months:** every service page indexed; ranking in the top 10 for "[service] Okanagan" terms (and "[service] [town]" if Option B); a steady flow of Google reviews; Imperial named in AI answers for at least 3 of the 10 prompts.

---

## Research sources
- Competitor site: https://www.qualityfinishing.ca/ (home, /what-we-do, /our-process, /our-work, /contact-us)
- Local results: [BBB Kelowna millwork](https://bbb.org/ca/bc/kelowna/category/millwork/accredited), [BBB Kelowna finish carpentry](https://bbb.org/ca/bc/kelowna/category/finish-carpentry), [Houzz: Mel-Tec](https://www.houzz.com/professionals/woodworkers-and-carpenters/mel-tec-custom-woodwork-and-design-pfvwus-pf~562971843), [Houzz: Specialized Woodworks](https://www.houzz.com/professionals/woodworkers-and-carpenters/specialized-woodworks-ltd-pfvwus-pf~1580769868), [Houzz: Airlie Carpentry](https://www.houzz.com/professionals/kitchen-and-bath-remodelers/airlie-carpentry-pfvwus-pf~256630016), [Houzz: Truwood](https://www.houzz.com/pro/truwood/truwood-custom-woodworks-ltd), [Houzz: Westwood](https://www.houzz.com/professionals/kitchen-and-bath-designers/westwood-fine-cabinetry-pfvwus-pf~1384325054), [California Closets Kelowna](https://www.locations.californiaclosets.ca/bc/kelowna), [Houzz wine cellars Okanagan](https://www.houzz.com/professionals/wine-cellars/c/Okanogan--BC)
- Question research: [Angi custom cabinets cost](https://angi.com/articles/custom-cabinets-cost.htm), [HomeGuide built-in bookshelves](https://www.homeguide.com/costs/built-in-bookshelves-cost), [Angi tongue-and-groove ceiling](https://www.angi.com/articles/cost-of-tongue-and-groove-ceiling.htm), [Angi faux beams](https://www.angi.com/articles/faux-wood-beam-installation-cost.htm), [buildit.ca millwork vs casework](https://buildit.ca/blog/the-difference-between-custom-millwork-and-casework/), [Houzz: working with a cabinetmaker](https://www.houzz.com/magazine/what-to-know-about-working-with-a-custom-cabinetmaker-stsetivw-vs~21302752), [RenoQuotes: questions for a cabinet contractor](https://renoquotes.com/en/blog/what-to-ask-a-cabinet-contractor-before-you-hire-them)
