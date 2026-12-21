# Patsonic Power Tech LLP

Responsive multi-page static website using React (JavaScript), Vite and
React Router. The approved homepage is retained alongside the complete
company, product, service, industry, gallery, career and contact pages.

## Development

Use Node.js 22.12+ or 24+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run commands from the project root.

## Validation and production

```sh
npm run lint
npm run build
npm run test:seo
npm run preview
```

The production build in `dist` contains pre-rendered HTML for every page, a
sitemap, robots.txt, llms.txt and a 404 page. Deploy **the contents of dist**
at the root of `https://www.patsonicpowertech.com/`; this site's canonical
domain, root paths and sitemap are not configured for subdirectory hosting.
`npm run build` first builds the Vite client and then pre-renders the routes.

Routing uses clean paths such as `/products/lv-switchboards/`. A static host
must serve each generated directory's `index.html`, redirect a directory URL
without its trailing slash to the trailing-slash version, and return a real
HTTP 404 with `404.html` for unknown paths (not a catch-all HTTP 200). Old
`/#/...` links are converted in the browser without losing search filters or
section anchors; fragments cannot be redirected by the server.

The included `.htaccess` supplies Apache's 404 page and long-lived caching
for hashed assets when `mod_headers` and `AllowOverride` permit it. On other
hosts configure equivalents. Do not cache HTML, robots.txt or the sitemap
immutably. Redirect HTTP and the non-www hostname to the canonical HTTPS
www hostname at the host; verify these redirects and response codes after
deployment. The Vite preview server's SPA fallback is not a production 404 test.

### Search and AI discovery

`src/content/seo.js` owns page titles, descriptions, canonical URLs, social
metadata, visible homepage FAQ content and JSON-LD. Product FAQ content and
related links live in `src/content/productGuidance.js`. Update these when adding pages or
changing verified business information. Product markup describes existing
product pages without inventing prices, stock, ratings or offers. FAQ markup
matches visible FAQ content; neither it nor `llms.txt` guarantees a rich result
or AI citation. Google does not use llms.txt as a search ranking signal.
The [keyword strategy and 24-page audit](docs/keyword-strategy.md) documents
intent mapping, evidence gaps, crawler tradeoffs and external next steps.

The robots policy permits search crawlers through the wildcard group while
disallowing GPTBot, ClaudeBot, CCBot and Google-Extended. Google-Extended's
opt-out also restricts grounding outside Google Search, including some Gemini
uses; change that policy if that tradeoff is not desired. robots.txt is a
crawler preference, not a guarantee against third-party collection. Do not
block JavaScript, CSS, images, search bots or the generated pages in the CDN.

Before launch, confirm the legal business identity, address, phone, email,
map, offerings and rights to the legacy photographs. The existing contact
details and photographs are carried over from the previous website and are
not independently verified. Deploy, verify the live URLs and structured
data, set up Google Search Console and Bing Webmaster Tools, submit
`https://www.patsonicpowertech.com/sitemap.xml`, and maintain the Google
Business Profile using verified information. Crawling and indexing are not
guaranteed. Test real-user Core Web Vitals after deployment.

## Pages and content

- `/`: approved animated homepage and interactive solution lab.
- `/about` and `/about/leadership`: company approach and leadership.
- `/products`: four solution families, each with its own page.
- `/products/lv-switchboards`: PCC, MCC, APFC, AMF and bus-duct detail pages.
- `/products/automation-drives`: DCS, PLC, HMI/SCADA and VFD detail pages.
- `/products/turnkey-solutions` and `/products/industrial-components`.
- `/services`, `/services/consultancy` and `/services/industrial`.
- `/projects`: searchable, industry-filtered application references.
- `/gallery`: category filters and a keyboard-accessible photo lightbox.
- `/careers`: expression of interest, not invented current job vacancies.
- `/contact`: published business contacts, maps link and enquiry draft.
- Unknown routes and invalid product/family combinations show a 404 page.

Shared portfolio content, route titles, image filenames and business contacts
live in `src/content/siteData.js`. Page layouts are in `src/pages/SitePages.jsx`.
Content is adapted from the client's previous website,
https://www.parasmaniswitchtech.com, including its company/owners, automation,
LV switchboards, turnkey, consultancy, industrial services, projects, gallery,
career and contact pages. Legacy technical capabilities are explicitly
qualified, not promised as ratings for every new project. Industry references
are not presented as verified completed-project case studies.

### Replaceable photographs and PNG branding

The supplied transparent `Logo_rb.png` is the source for the smaller
`src/assets/patsonic-logo.png` used for the header, footer and branded visuals.
Regenerate the optimized image when the original logo changes.
Also replace `public/images/patsonic-power-tech-logo.png` for social previews
and organization markup; update the social-image dimensions in
`src/content/seo.js` if they change.
`ArtworkBrand` in `src/components/EngineeringArt.jsx`
crops transparent margins with an SVG viewBox, preserving the original artwork
and its proportions. Symbol-only placements crop the same image. Small panels
use a theme-controlled light surface for contrast. The favicon retains `Logo.png`.

### Navigation and footer

`src/content/navigation.js` defines the shared hierarchy:

- Home.
- Company: About Patsonic, Our leadership, Careers & opportunities.
- Products: all solutions, four solution families and all nine product details.
- Services: all engineering services, consultancy and industrial support.
- Projects, Gallery and Contact.

All 24 routes are reachable from desktop and mobile header navigation.
Company and Services use disclosure submenus; Products uses a grouped mega menu.
Interior pages include contextual company, service or product navigation,
alongside the product-detail range sidebar. Current pages are marked, closed
menus are inert, and Escape closes a submenu before the mobile navigation.
The header slides upward when the footer enters the viewport and returns when
it leaves. Open menus and visible keyboard focus keep navigation accessible.
The slide respects Pause and reduced-motion preferences.

The dark footer shares the navigation data and includes a contact invitation,
grouped links, business contacts, directions, a project-brief action, back-to-top
navigation and the MONTS credit. All styling uses the central theme tokens.

Locally hosted reference photographs are in `public/images/legacy`.
Replace an image at the same filename or change its entry in
`src/content/siteData.js`; update its description/caption in the page where
necessary. The automation control-room reference uses the descriptive
`industrial-automation-control-room-reference.jpg` filename; the original
`automation.jpg` remains for compatibility and is no longer used by the pages.
No old-site image hotlinks are required at runtime. The careers
page includes an explicit space for an approved current team photograph.
Confirm permission to reuse every legacy photograph before launch.

### Static forms

Contact and career forms validate the entries and prepare a `mailto:` draft
plus a downloadable text copy. Users must open their email app, review and
send the message themselves. Resume attachments are added manually there.
Long drafts may exceed an email client's URL limit; use the text download.
The global project-brief dialog has a **Send email** button that opens the
visitor's email app with the recipient, subject and full brief prefilled.
The visitor reviews and sends it there. The dialog keeps a copyable message
and a retry link in case no email app is configured or a long URL is truncated.

### Email setup

Edit `src/setup.js`:

- `companyEmail`: recipient for project briefs, contact/career drafts and
  general company email links throughout the website.
- `purchaseEmail`: recipient for purchase enquiry links.

Run `npm run build` and redeploy after changing these public email addresses.
Do not put passwords, SMTP credentials or API keys in this file. No email
service is needed for opening a prefilled message in the visitor's email app.

There is no backend, upload, submission storage or automatic email service.
Forms say explicitly that nothing has been sent. The legacy business email,
telephone numbers and address remain visible for confirmation; do not
silently replace them with unverified Patsonic aliases.

## Colours

Edit `src/theme.css` to change the entire website palette. All CSS and SVG
colours reference its custom properties. Start with `--brand-primary` (blue),
`--brand-accent` (teal), the related accent hover/ink shades, and the surface
and text tokens. The supplied logo is an image: recolouring the website does
not recolour the original artwork.

Cards use varied corner arcs, half circles, circuit rings and diagonal washes,
with slow hover movement. Their pale blue/teal surfaces and decorative colours
are derived from the brand tokens in `src/theme.css`; shared styling lives in
`src/SurfaceEffects.css`. The approved header is unchanged.

Light content sections use blue-to-white-to-teal gradient backgrounds, with a
soft alternate gradient for tinted sections. Adjust `--page-background` and
`--page-background-soft` in `src/theme.css`. Dark heroes, service sections,
calls to action and the footer retain their contrasting backgrounds.

The industry filter uses a themed select-only combobox rather than the native
operating-system popup. It supports pointer/touch, arrows, Home/End, typeahead,
Enter/Space, Escape to cancel, Tab to commit and outside-click dismissal.
Filters remain URL-backed and do not reset page scroll.

Contact telephone, email and maps actions are presented as labelled action
cards. Activation plays a 1.15-second energy pulse without delaying or replacing
the native `tel:`, `mailto:` or maps destination. Keyboard activation also
replays the pulse. Pause and reduced-motion preferences disable the effects.

## Homepage

All website text uses a minimum of 16px, including labels, controls, and
mobile layouts. The shared minimum is `--font-min` in `src/index.css`.
Illustration annotations use HTML text rather than scaled-down SVG lettering.

The homepage includes responsive navigation, a Products dropdown, portfolio
dialogs linking to full solution pages, service accordions, concept galleries,
and a prefilled project-brief email. Menu links open the corresponding pages;
homepage discovery links scroll to their sections.

The industrial/creative art direction uses editorial typography, an animated
engineering scene, and an interactive solution showcase. Hover, keyboard
focus, or tap a portfolio card to change the concept preview; its separate
Explore button opens the product dialog. All illustrations are original
concepts, not photographs or verified product specifications.

Animation uses CSS, SVG, and IntersectionObserver without extra runtime
dependencies. Offscreen illustrations pause automatically; mobile uses
slower hero motion and fewer decorative loops. A pause control stops motion;
reduced-motion preferences disable motion and reveal all content.
Service panels expand and collapse over one second, and product-card hover
effects and artwork crossfades ease over roughly one second without
overriding scroll reveals. The capability ribbon moves slowly and stops
under reduced motion or the motion pause control.
The cursor follower uses time-based easing with a 140ms response time,
stops updating when settled, and is supplementary to the native cursor.
It is disabled for touch, paused motion, and reduced-motion preferences.

Shared engineering visuals use the supplied Patsonic artwork: the cabinet
first receives an incoming current pulse, then assembles its frame, doors,
instruments, and full-logo roof plate before power flows out. After the initial
seven-second assembly/current cycle and two further current cycles, the entire
sequence restarts (21 seconds of active animation time). Restarting follows the
CSS animation rather than a wall-clock timer, so offscreen and paused artwork
does not rebuild in the background;
automation screens trace a graph over 3.8 seconds and animate all five bars
and four sidebar indicators, with the full small logo at the screen's top right.
Turnkey diagrams highlight Designing, Planning,
Building, and Integration in a 16-second cycle around the brand monogram,
with a filling/draining energy symbol. Drives, wiring, and sensors arrive
in a repeating component stack. Both diagrams are enlarged and use no visible
phase/component labels; their accessible illustration descriptions remain.
These shared visuals stay consistent in
the hero, Patsonic's Solution Lab, and gallery wherever they are used.
Interior pages add original blueprint, diagnostic-instrument, production-line,
team-network, career-path and message-network SVG animations, styled in
`src/pages/SitePages.css`. Route changes reconnect reveal and offscreen
observers, reset scroll/focus, and update page titles and descriptions.

The hero crossfades through all four concepts every eight seconds. Numbered
controls also work manually. Automatic changes stop for reduced motion,
the global pause control, a hidden tab, an offscreen hero, an open dialog,
or keyboard focus within its controls. Manual selection remains available.
Reduced-motion and paused views show the complete, static artwork.
The footer credits MONTS and links to https://maunank.com.

Desktop Products and mobile navigation animate opening and closing over
0.8 seconds, with gently staggered entries and slow hover/focus accents.
Closed menus become inert and hidden from assistive technology immediately;
Escape, outside clicks, page selection, and breakpoint changes close them.
The same pause/reduced-motion controls disable these transitions.
Mobile navigation begins at 1180px to accommodate the complete menu.

## Source-code protection

Production builds are explicitly minified, with public source maps disabled.
Deploy only `dist`, never the project source or the Vite development server.
The illustrations are SVG/CSS, not encrypted canvas files. Browser-delivered
JavaScript, SVG, images, and rendered designs cannot be kept secret or made
copy-proof: a browser needs usable assets to display them. Obfuscation can
increase effort but is not encryption or a copying guarantee, and has not
been added. Do not put secrets in frontend code. Retain ownership records
and use approved copyright/licensing notices for legal protection.

## Before launch

- Approve migrated copy, leadership names and current company information.
- Confirm actual products, ratings, service scope, contacts and career details.
- Replace reference photographs with approved current images and confirm rights.
- Connect a real submission service only if automatic enquiries are required.
- Review the indexable page metadata and structured data after approving content.
- Deploy at the canonical domain root and complete the search setup above.
