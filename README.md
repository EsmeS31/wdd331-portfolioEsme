# wdd331-portfolioEsme
**Student:** Esme Sanchez
**Semester:** Fall 2026
**Live Site:** [View Site](https://esmes31.github.io/wdd331-portfolioEsme/)
## About
This repository is my portfolio for WDD 331R: Advanced CSS.
Each week I add new pages and styles as I work through the course
assignments. The site deploys automatically to GitHub Pages on
every push to main.

## Resume and Contact Pages
The [resume](resume.html) page uses semantic sections and experience entries.
It has print styles in `css/main.css`, so the navigation and theme control are
hidden on paper and web links show their addresses. Use the browser's print
preview to save the resume as a PDF. The [contact](contact.html) page has
labelled name, email, and message fields plus an updates checkbox. The form is
a front-end example and does not send messages to a server.

## Theme and Colors
The site supports light and dark themes, with a system option that follows
the visitor's device preference. Use the theme control on any page to choose
a preference; the selection is saved between visits.

Shared seed colors, the `oklch()` accent ramp, and light/dark semantic tokens
for all pages are defined in [`css/tokens/colors.css`](css/tokens/colors.css).
Spacing, typography, radius, transition, icon, and focus tokens live in
[`css/tokens/variables.css`](css/tokens/variables.css). Assignment stylesheets
reuse these shared tokens, with aliases where needed for existing styles.

## Typography System
The shared stylesheet uses a minor-third modular type scale (ratio 1.2) based
on a 1rem / 16px body size. Eight scale steps run from `--font-size-xs` through
`--font-size-4xl`; the display steps use `clamp()` so they grow smoothly from
360px to 1440px viewport widths. Semantic role tokens such as
`--font-size-body`, `--font-size-heading-lg`, and `--font-size-display` map
those steps to their purpose. Body and heading line heights are separately
tuned in the same token file. DM Sans is loaded for headings with
`display=swap` and a system sans-serif fallback; body copy stays in the
system sans-serif stack for comfortable reading.

## Pages
- [BYU-Idaho Home Reimagined](unit-7/reimagined-home/) — [View on Pages](https://esmes31.github.io/wdd331-portfolioEsme/unit-7/reimagined-home/) (student work)
- [Home](index.html)
- [Custom Properties and Nesting](unit-1/custom-properties/index.html)
- [Layered Components](unit-2/layered-components/index.html)
- [Temple Factoids](unit-2/postcss-demo/index.html)
- [Visual Effects](unit-3/visual-effects/index.html)
- [Editorial Layout](unit-4/grid-layouts/editorial.html)
- [Card Grid](unit-4/grid-layouts/cards.html)
- [Container Queries](unit-4/advanced/container-demo.html)
- [Sticky Sidebar](unit-4/advanced/sticky-demo.html)
- [Meaningful Motion](unit-6/motion/index.html)
- [CSS Motion Path](unit-6/motion-path/index.html)
- [Resume](resume.html)
- [Contact](contact.html)

## Unit 7 Homepage Notes
The reimagined BYU-Idaho page loads the shared `css/main.css` file and adds
page-specific styles beside its `index.html`. It uses BYU-Idaho Brand Blue
(`#006EB6`) with black, white, and neutral gray. The page uses the browser's
system sans-serif font as a web-safe stand-in for the licensed Acumin and
Minion fonts used for official public-facing materials. The dark theme uses
charcoal surfaces, light text, and Brand Blue accents, and follows the visitor's
system preference by default. The visible student-work notice makes clear
that this is a class project and not the official university website.

The [BYU-Idaho brand color guide](https://www.byui.edu/branding/color-guide),
[font guidance](https://www.byui.edu/branding/fonts-typefaces), and
[official logo guidance](https://www.byui.edu/branding/logos/official) informed
these choices.

## Token Audit
I removed custom properties from the shared color and variable files that had
no CSS consumers. I kept the short spacing aliases that are used by the
earlier course pages and added the shared `accent-color` setting to the form
controls through the color tokens.
