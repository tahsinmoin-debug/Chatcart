# Static mockup

Round 1 static UI mockup of ChatCart. HTML, CSS and a little JavaScript for the demo interactions; nothing is connected to a backend, and every name, number and order is sample data.

| Page | What it shows |
| --- | --- |
| `index.html` | Landing page: animated hero, the problem, a pinned left-to-right "parcel journey" through the six steps, pricing |
| `chat.html` | Customer chat demo: a Banglish Messenger conversation turning into a checked order, step by step |
| `dashboard.html` | Seller dashboard: orders with refusal risk and reasons in Bangla, payment checks, confirm and book courier, return requests, monthly insights |

Run it locally: open `index.html` in a browser, or run `python3 -m http.server` inside this folder and visit http://localhost:8000.

Deployed automatically to GitHub Pages by `.github/workflows/pages.yml` on every push to `main` that changes this folder.

Fonts: Anybody (variable width) and Hind Siliguri, self-hosted from Fontsource under the SIL Open Font License.

Animation: GSAP and ScrollTrigger (GSAP standard no-charge license) and Lenis smooth scroll (MIT), self-hosted in `assets/vendor/`. All motion is turned off for visitors who prefer reduced motion, and the parcel journey becomes a vertical list on phones.
