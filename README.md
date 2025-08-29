# Ontario G1 Practice — Static Website

A modern, static HTML/CSS/JS site to practice for the Ontario G1 knowledge exam. It includes 10 practice test sets (20 questions each) and a 40‑question full mock with a 30‑minute timer, immediate feedback, and a results review. No backend or build step required.

## Highlights

- Government‑style UI with compact header and footer
- Modern hero section with inline app logo and badges
- Session status bar with a news‑style scrolling ticker (Session ID, Started, Current time)
- 10 practice sets (test1–test10) + full mock test with a countdown and pre‑test overlay
- Instant feedback, auto‑advance, progress bar, and results review
- Accessibility touches: reduced‑motion support, keyboard operation, and readable typography
- All vector assets (SVG) for sharp, fast rendering

## Project Structure

- `index.html` — Home page with hero, facts, instructions, ticket‑style practice listing, and the scrolling session ticker
- `test1.html` … `test10.html` — Practice tests (20 questions each, mixed signs + rules)
- `fulltest.html` — 40‑question full mock test with a 30‑minute timer and pre‑test rules/acceptance overlay
- `about.html` — About page and project context
- `style.css` — Design system, components, and responsive styling (includes ticker and "hero-modern" styles)
- `script.js` — Test runner, session utils, beforeunload protection, and ticker logic
- `questions.js` — Question bank (roads signs + rules of the road)
- `assets/images/` — SVG images (logo, wordmarks, road signs, etc.)

## How it Works

### Data Model (questions.js)

Each question has the following shape:

```text
{ prompt: string, options: string[4], answer: 0|1|2|3, image?: string }
```

`window.G1_QUESTIONS` exposes named groups used by pages via `<body>` attributes:

- `data-page`: `practice` | `fulltest` | `home` | `about`
- `data-test-id`: e.g., `test1`, `test2`, …, `full`
- `data-limit`: number of questions for the practice page (default 20)
- `data-timer`: seconds for countdown (full test only; default 1800)

### Test Runner (script.js)

- Renders one question at a time with optional sign image
- Immediate feedback (green/red), disables options, and auto‑advances after a short delay
- Progress bar + progress text
- Skip button (counts as incorrect in the results)
- Full mock only: 30‑minute countdown, pre‑test rules overlay, and 5‑second start countdown
- Results view with Pass/Fail pill, score, time used, and per‑question review
- Protection: shows a browser confirmation if you try to refresh or leave mid‑test; removed once results show

Scoring: pass threshold is 75% in the runner. Note: the "Facts" section mentions 80% as the typical official guideline; this is for information only.

### Session + Ticker

- Session ID is generated once and stored in `localStorage` (`g1_session_v1`) with the start timestamp
- Header meta shows a news‑style scrolling ticker of Session ID, Start time, and live Current time
- The ticker duplicates content for a seamless loop and respects `prefers-reduced-motion`
- Hovering the ticker pauses the scroll

## Run Locally

This is a static site — you can open `index.html` directly in a browser. For correct relative paths and a closer production feel, use a local HTTP server.

Optional local server options:

```bash
# Python 3
python -m http.server 5500

# Node (if installed)
npx http-server -p 5500
```

Then open <http://localhost:5500/> in your browser.

## Customization

- Branding:
  - App logo: `assets/images/logo-mark.svg`
  - Wordmarks: `assets/images/og-iamge-ontarrio.svg` (Ontario), `assets/images/og-iamge-can.svg` (Canada)
  - Footer logos use `logo-mark.svg` for consistency
- Ticker speed: see `setupMetaTicker()` in `script.js` (`pxPerSec` and `minDur` per ticker size)
- Questions: edit or extend pools in `questions.js`
- Pass threshold: currently 75% in `script.js`; adjust as desired
- Styles: core tokens are in `:root` CSS variables in `style.css`

## Accessibility

- Reduced motion: ticker animation stops under `prefers-reduced-motion`
- Keyboard: options are focusable and selectable; pre‑test overlay controls are standard form elements
- Color/contrast: high‑contrast tags and pills; system fonts for readability

## Deployment

Because this is static, you can deploy anywhere that serves files over HTTP:

- GitHub Pages: push to a repo and enable Pages on the main branch (root folder)
- Any static host (Netlify, Vercel, Cloudflare Pages) — point to the project root

## Known Limitations

- Question bank is for practice only and not official content
- Ticker structure is fully implemented on the home page; other pages use a simpler meta bar
- Browsers often show a generic message for the leave/refresh confirmation dialog

## Project Report (Summary of Work)

What was built and refined in this app:

1. Core site and tests
	- Multi‑page static site with 10 practice tests, a full mock test, and an about page
	- Test engine with immediate feedback, skip, timer (mock only), auto‑advance, and results

2. Branding and UI
	- Government‑style header/footer with compact layout
	- Modern single‑block hero with inline app logo and badges
	- Ticket‑style practice listing and unique sections (How it Works, Rules)
	- Facts bar (Questions • Marks • Tests) with official 80% pass mark noted

3. Session + meta ticker
	- Converted the meta area into a news‑style scrolling ticker
	- Slowed the crawl on request; hover to pause; respects reduced motion
	- Ensured the live current time updates inside the moving ticker
	- Added a compact top‑bar mini ticker for the “Ontario Driver Knowledge Practice” banner

4. Polish and fixes
	- Footer logo standardized to `logo-mark.svg` across all pages
	- Aligned top‑bar links with the mini ticker across breakpoints
	- Added leave/refresh warning during an active test to prevent accidental loss

## File Map (Quick Reference)

```text
index.html           # Home + hero-modern + session ticker
test1.html..test10.html  # Practice tests (20 Q)
fulltest.html        # Full mock (40 Q, 30m timer, pre-test overlay)
about.html           # About page
style.css            # Theme tokens, components, unique sections, ticker
script.js            # Test runner, session/ticker, beforeunload protection
questions.js         # Question bank (signs + rules)
assets/images/       # SVG assets (logo, wordmarks, signs, etc.)
```

## License

This project is provided as‑is for educational purposes. No affiliation with any government agency. Replace or add a license here if needed.
