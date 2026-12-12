# Trust Mandate Africa: website

The site for trustmandateafrica.org, built with [Astro](https://astro.build) as static HTML and CSS, with a little JavaScript.
Home, Programs and Donate follow the approved designs in *Trust Mandate Africa website redesign.pdf*. The other pages reuse the same design system.

## Setup

You need Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

## Deploy (trustmandateafrica.org on go54 / cPanel)

Every push to `main` runs `.github/workflows/deploy.yml`, which type-checks and builds the site, then uploads `dist/` over FTPS. It needs these repository secrets (GitHub → Settings → Secrets and variables → Actions):

| Secret | Value |
|---|---|
| `FTP_SERVER` | FTP host from cPanel, e.g. `ftp.trustmandateafrica.org` |
| `FTP_USERNAME` | cPanel FTP account |
| `FTP_PASSWORD` | its password |
| `FTP_SERVER_DIR` | optional, defaults to `public_html/` |

Until `FTP_SERVER` is set, the workflow builds but skips the upload. You can also run it by hand from the Actions tab.

`public/.htaccess` serves clean URLs (`/about` → `about.html`), forces HTTPS on the bare domain, sets the 404 page and adds caching. It needs Apache or LiteSpeed, which go54 cPanel hosting uses. On any other host, serve `dist/` with the same rules.

## Project layout

```
src/
  config/site.ts        Site settings, registered details, form endpoints, bank details, navigation
  content.config.ts     Content collection schemas (areas, programs, events)
  content/
    areas/*.yaml        The six areas of work
    programs/*.md       One file per program (frontmatter + body)
    events/*.yaml       Calendar entries, each pointing at a program
  data/evidence.ts      "Why now" evidence cards on the home page
  layouts/Base.astro    <head> and SEO, fonts, theme, header, footer
  components/           Header, Footer, Logo, Icon, SeatRing, AreaCard, ProgramCard, BankCard, forms…
  pages/                One file per route (see below)
  scripts/              forms.ts (validation), filter.ts (chips), reveal.ts (motion fallback)
  styles/tokens.css     Colour, type and layout tokens, light and dark
  styles/global.css     Base styles, buttons, cards, chips, forms, motion
  assets/               Put hero.jpg here (see "Hero photo")
public/                 favicon.svg, robots.txt, og/*.png (Open Graph images)
```

Routes: `/`, `/about`, `/programs`, `/programs/[slug]`, `/programs/area/[area]`, `/events`, `/events/[in-person|online|hybrid]`, `/insights`, `/fellowships`, `/partner`, `/get-involved`, `/donate`, `/governance` (with `#privacy` and `#code-of-conduct`), `/contact`, and the 404 page.

## Add a program

1. Create `src/content/programs/<slug>.md`. The file name becomes the URL, `/programs/<slug>`.

   ```md
   ---
   title: "Bias Audit Live"
   area: ethics-fairness-bias        # file name from src/content/areas/
   status: Planned                   # Planned | Open | Closed | Completed
   format: "Public audit · half day"
   delivery: in-person               # in-person | online | hybrid
   phase: 1                          # 1, 2 or 3
   audience: [Researchers and educators, Technology and AI companies]
   summary: "One sentence shown on cards."
   featured: true                    # shows in Programs → Featured programs
   order: 5
   ---

   Body text for the program page.
   ```

2. To turn the program's name into a link on its area card on `/programs`, add `slug: <slug>` to that program in `src/content/areas/<area>.yaml`.

The build checks every field. A typo in `area` or `delivery` stops the build and names the file.

## Add an event

Create `src/content/events/<name>.yaml`:

```yaml
program: bias-audit-live     # a program file name
date: 2027-03-14             # ISO date; leave null to show the [Date] placeholder
displayDate: null            # optional free text, e.g. "14–15 March 2027"
location: Lagos              # or null
order: 5                     # used only while dates are null
```

Events appear on `/events` and on the home page under "Coming up". The home page shows the first four, and its heading counts them: "Four programs on the calendar".

## Hero photo

Save the photo as `src/assets/hero.jpg` (`.png` or `.webp` also work). It is then served automatically as a `<picture>` with AVIF and WebP, several widths, and set width and height. Until a photo is there, the labelled placeholder from the design shows. Set the alt text in `src/components/HeroMedia.astro`.

## Forms

The newsletter, partner enquiry and contact forms validate in the browser. Their endpoints are set in **one place**:

```ts
// src/config/site.ts
export const forms = { newsletter: '', partner: '', contact: '' };
```

While an endpoint is empty, the form shows a "Not connected yet" note. Submitting a valid form then says nothing was sent. Once you set a URL (Formspree, Basin, your own API…), the form POSTs `FormData` with `Accept: application/json` to it and shows a thank-you.

## Donate page

`donate.live` in `src/config/site.ts` is `false`. While it is false, the page shows the "Not live yet" warning and the counsel note. Each bank field has `value: null`, which shows its placeholder and turns its Copy button off. To go live:

1. Fill in each `value` in `donate.accounts`. Each field's Copy button switches on by itself.
2. Set `largeGiftThreshold` and `site.donationsEmail`.
3. Set `donate.live = true` **only after** the organisation is registered and has a bank account in its own name.

## Design system notes

- **Tokens:** `src/styles/tokens.css`. Light is the default. Dark comes from the OS setting, or from the header toggle, which saves the choice in `localStorage`.
- **Colour roles:** green accent only on buttons, links, active nav and the closing CTA band. Ink surfaces on the home hero, Donate hero, footer, the 10% card, "Other ways to give", the fraud warning, area 06 and phase 3. Amber on H1 highlights, key numbers, the seat motif, Donate on coloured bands and the focus ring.
- **Area colours:** set `data-area="1…6"` on any element to get `--tone`, `--tint` and `--tone-text`.
- **Icons:** Lucide paths, inlined in `src/components/Icon.astro`: 1.75 stroke, round caps. To add one, paste its inner SVG under a new key.
- **Motion:** CSS only, transform and opacity. Reveals use `animation-timeline: view()`. Where that isn't supported, `src/scripts/reveal.ts` (under 1 KB) adds an IntersectionObserver fallback. Everything is off under `prefers-reduced-motion`, and content stays visible without JavaScript.
- **Filters:** the chips on `/programs` and `/events` are plain links to pre-rendered filtered pages, so they work without JavaScript. With JavaScript they act as `aria-pressed` toggle buttons that filter in place.
- **JavaScript:** about 4 KB gzipped in total: menu, theme, filters, copy and forms.

## SEO

- Each page sets its title and description through `<Base title description>`.
- Canonical URLs come from `site` in `astro.config.mjs`.
- `@astrojs/sitemap` builds `sitemap-index.xml`, and `public/robots.txt` points to it.
- Open Graph images are in `public/og/`: `default.png`, `programs.png` and `donate.png`, 1200×630. A page picks one with `ogImage="/og/…"`.
- The Organization (NGO) JSON-LD is in `Base.astro`. It adds legal name, registration number, address, email, founding year and social links **only** once those are set in `src/config/site.ts`.

---

## Placeholders to confirm before launch

On the site, each placeholder appears as a dashed amber `[label]`. To find them in code, search for `<Ph>` or `null` in `src/config/site.ts`.

### Registered details: `src/config/site.ts` → `site`
| Placeholder | Where it shows |
|---|---|
| `legalName`: [Registered name of the organisation] | /governance, JSON-LD (the Donate account names are set separately, under `donate`) |
| `registrationNumber`: [number] | Footer (every page), /governance, JSON-LD |
| `copyrightYear`: [year] | Footer (every page) |
| `email`: [hello@domain] | /contact, JSON-LD |
| `donationsEmail`: [donations@domain] | /donate, /contact |
| `address`: [Address] | /governance, /contact, JSON-LD |
| `foundingYear`, `sameAs` (social links) | JSON-LD only |

### Donate: `src/config/site.ts` → `donate`
| Placeholder | Where it shows |
|---|---|
| `live: false` (shows "Not live yet" and the counsel note) | /donate |
| `largeGiftThreshold`: [amount] | /donate |
| NGN account: account name, [Bank name], [10-digit NUBAN], reference | /donate |
| USD account: account name, [Bank name], [Bank address], [Account number or IBAN], [SWIFT code], [If your bank requires one], reference | /donate |
| GBP / EUR account: account name, [Bank name], [IBAN], [SWIFT code], reference | /donate |

### Forms: `src/config/site.ts` → `forms`
| Placeholder | Where it shows |
|---|---|
| `newsletter` endpoint (Not connected yet) | Home, /events, /insights, /get-involved |
| `partner` endpoint | /partner |
| `contact` endpoint | /contact |

### Content
| Placeholder | File |
|---|---|
| Evidence sources: [Read the source: add link] ×3 | `src/data/evidence.ts` (`source`) |
| Event dates: [Date] ×4 | `src/content/events/*.yaml` (`date`) |
| Event locations: [Location] | `src/content/events/*.yaml` (`location`) |
| Hero photo | `src/assets/hero.jpg` |
| [Confirm with trustees]: "No sponsor chooses our speakers…" | `src/pages/index.astro`, `about.astro`, `partner.astro` |
| [Confirm with trustees]: fraud warning | `src/pages/donate.astro` |
| [Confirm] ×3: promises (accounts, supporters, influence) | `src/pages/donate.astro`, `governance.astro`, `partner.astro` |
| [Seat allocation by group: confirm] | `src/pages/programs/[slug].astro` (Whose Fairness? only) |
| [Founding story…], [Founder name], [Trustee name], [Role] | `src/pages/about.astro` |
| [Trustee names], [Link once published], [List once confirmed] | `src/pages/governance.astro` |
| Privacy Notice, Code of Conduct (full text) | `src/pages/governance.astro` (`#privacy`, `#code-of-conduct`) |
| Fellowship steps, eligibility, dates, cost | `src/pages/fellowships.astro` |
| Volunteer roles and time commitment | `src/pages/get-involved.astro` |

### Copy written for pages without an approved design
The PDF has no designs or copy for **About, Events, Insights, Fellowships, Speak and partner, Get involved, Governance, Contact, 404 and the program detail pages**. Their headings and short intros reuse approved wording wherever it existed. Everything else on them is new draft copy, and should be replaced with the original prototype's wording (word for word) or approved by the trustees before launch.
