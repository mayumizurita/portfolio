# Mayumi Zurita · Portfolio

Personal portfolio for IS117 at NJIT. Two layouts of the **same content**, built for the Build A/B stage:

| Version | Layout | Live link |
| --- | --- | --- |
| **B (preferred)** | Home page with a separate page for each project | https://mayumizurita.github.io/portfolio/ |
| A | One long scrolling page | https://mayumizurita.github.io/portfolio/one-page.html |

Plan and Build A/B record: [FDE research site](https://mayumizurita.github.io/forward-deployed-engineer-research/plan.html).

## How it is built

- React + Vite. All words and links live in [`src/content.js`](src/content.js); both layouts read it, so they never drift apart.
- Reusable components (`ProjectCard`, `CaseStudy`, `Resume` …) are in [`src/components.jsx`](src/components.jsx).
- [`src/LayoutB.jsx`](src/LayoutB.jsx) keeps one piece of **state**, the current page, and the screen is drawn from it (UI as a function of state). [`src/LayoutA.jsx`](src/LayoutA.jsx) shows everything on one page.
- A GitHub Actions workflow builds, runs the checks, and publishes to GitHub Pages on every push to `main`.

## Run it

Requires Node.js 22.

```sh
npm ci
npm run dev        # local preview
npm run build
npm run check      # same checks on both layouts (needs: npx playwright install chromium)
```

## Privacy

No phone number, personal email or home address is published. The résumé PDF is a public version. The career reflection stays private in Canvas.

AI help: Claude (an AI coding assistant) wrote the code from the author's plan; content choices and checks are the author's. See "How this site was made" on the site.
