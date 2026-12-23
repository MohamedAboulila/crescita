# crescita

The Crescita site: a static site published with GitHub Pages at
https://mohamedaboulila.github.io/crescita/

- `index.html` — home page. The offer ladder, the six areas, who it is for.
- `assessment.html` — the free 15-question growth assessment.
- `assets/` — styles, the Arabic layer, the assessment app, the brand mark, icons.

## Language

Every page has a full English and Arabic version. The toggle in the header swaps
the whole page and sets `dir="rtl"`; it remembers the choice in `localStorage`.
`?lang=ar` / `?lang=en` forces a language for a link. Arabic strings live in
`assets/ar.js`, keyed by the English source text; add a key there when you add copy.

## Assessment data

`assets/assessment-app.js` writes to the same Supabase project as the portfolio
assessment (`jgccqzblrlcucvbdayea`), tables `assessments`, `assessment_answers`,
`assessment_results`, `assessment_events`. The publishable key is public by design;
row access is controlled by the project's policies. Do not change the project or the
table names here without changing them on the portfolio page too — both share the data.

## Adding a custom domain later

Everything internal is a relative path, so a domain move is a small change:

1. Add the domain in **Settings → Pages → Custom domain** and point the DNS records
   GitHub gives you. Keep the repository name; the site moves to the root of the domain.
2. Make the two social-preview tags absolute, since crawlers do not resolve relative
   `og:image` URLs: in `index.html` and `assessment.html`, change
   `<meta property="og:image" content="assets/og-cover.png">` to the full
   `https://<domain>/assets/og-cover.png`.
3. Add a `CNAME` file at the repository root containing the bare domain.
4. Optional but recommended: add `<link rel="canonical" href="https://<domain>/...">`
   to both pages.

Nothing else in the markup or the styles refers to the `github.io` hostname.
