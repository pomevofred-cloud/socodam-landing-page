# SOCODAM landing page

Client preview of the new SOCODAM website: one responsive page, built from the approved
"Concept B Refined" design.

**Live:** https://pomevofred-cloud.github.io/socodam-landing-page/

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run dev       # local development
npm run build     # type check, then build to dist/
npm run preview   # serve the built site
```

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Where things are

| Path | What it holds |
|---|---|
| `src/content/en.ts` | All text, figures, contact details and links |
| `src/content/types.ts` | The shape every language file must follow |
| `src/content/site.ts` | Whether search engines may list the site |
| `src/styles/tokens.css` | Colours, type sizes, spacing, layout and motion |
| `src/styles/base.css` | Page defaults, focus style, scroll reveals |
| `src/components/` | One component per section, with its own styles |
| `src/scripts/main.ts` | Header, reveals, forms, notices |
| `src/assets/` | Photos and logos; the build creates AVIF, WebP and JPEG sizes |

The site is built with [Astro](https://astro.build): it outputs plain HTML and CSS plus one small script.

## Still a demonstration

- **File tracking** shows a sample file. Any other reference gets a message that live tracking is not
  connected, with an email link. To connect it, replace the `submit` handler in `src/scripts/main.ts`
  with a call to the tracking API.
- **Newsletter** checks the address, then says that nothing was saved or sent. It needs a mailing
  service such as Brevo or Mailchimp.
- **Request a Quote** opens the visitor's email app with a prepared message.

## Before the real launch

1. Buy a Neue Montreal **Web Licence** from [Pangram Pangram](https://pangrampangram.com/products/neue-montreal).
   This preview uses the free-to-try version as a client pitch, with a reduced character set.
   The font is not covered by any licence in this repository and must not be reused from it.
2. Confirm the facts below and get consent from the people in the photos.
3. Set `indexable: true` in `src/content/site.ts`.
4. For a custom domain, set `SITE_URL` and `BASE_PATH=/` in the build, and add the domain in the Pages settings.

## Facts and sources

Taken from SOCODAM's own presentation and approved page copy, not independently verified: founding in
October 1986, 1998 Ministry of Finance authorisation, 18 locations, 6 operating areas, DGDA approval,
memberships (FIATA, FEC, ACCAD, ALNA, CBL-ACP), phone, email and address.

## Adding French

Copy `src/content/en.ts` to `fr.ts`, translate it, register it in `src/content/index.ts`, then add
`src/pages/fr/index.astro` with `<LandingPage locale="fr" />`.

## Credits

Icons: [Lucide](https://lucide.dev), ISC licence (`LUCIDE_LICENSE.txt`). Photographs and logos belong to SOCODAM, Capital
Logistics and SODASSUR.

## Motion

- Timings are tokens in `src/styles/tokens.css`; the styles are in `src/styles/motion.css`; the script is `src/scripts/motion.ts`. There is no animation library.
- `data-reveal` makes an element rise in when it is first seen. `data-reveal="photo"` unveils an image.
- `<Count value="40" />` counts up from zero once. The real number is always in the page, for screen readers, print, reduced motion and visitors without JavaScript.
