# CSS Coaching Lab — Offline Learning Pack

A beginner-to-intermediate CSS practice course made with plain HTML, CSS, and JavaScript.

## Start
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Select a session from the left navigation.
4. Read the concept, complete the challenge, answer the quick check, and write notes.
5. Select **Magic Slate** in the top navigation to edit HTML, CSS, or JavaScript beside the live preview.
6. Open `class-bundle.html` for reusable class examples and download `bundle.css` for your own projects.

No build tools, npm, server, or account are required. The course works offline. The Google Font import in `styles.css` is optional; the page falls back to local system fonts if there is no internet.

The lesson list and lesson content scroll independently. Magic Slate opens as a dedicated workspace with an equal-width live preview and code editor, CSS selected by default, and HTML/CSS/JavaScript available from the editor tabs. A magnetic-style tool rail provides a centered render action and a compact-editor toggle; the live preview remains visible and the CSS source stays in one vertically scrollable pane. Its starter preview demonstrates a CSS button animation triggered by JavaScript and honors reduced-motion preferences.

## Deploy with GitHub Pages

This is a static site and does not need a build step. The included GitHub Actions workflow publishes the project when changes are pushed to `main` or `master`.

1. Create a GitHub repository and upload the contents of this folder.
2. In the repository, open **Settings → Pages** and set the publishing source to **GitHub Actions**.
3. Push to `main` or `master`, or manually run **Deploy static site to GitHub Pages** from the **Actions** tab.
4. Open the published URL shown in the workflow run.

GitHub Pages sites are public, including sites backed by private repositories. GitHub Free requires a public repository for Pages; use a private repository only if the account plan supports Pages for private repositories. Do not put credentials or private data in this static site.

## Course map
1. CSS mindset & setup
2. Selectors & specificity
3. The box model
4. Typography & color
5. Flexbox layouts
6. CSS Grid
7. Responsive design
8. Reusable classes & polish

## Included files
- `index.html` — interactive course dashboard
- `styles.css` — course UI styles
- `app.js` — lesson content, quiz logic, progress and notes
- `class-bundle.html` — searchable class reference
- `bundle-page.css` — reference page styles
- `bundle.js` — class filter interaction
- `bundle.css` — reusable starter class bundle for your projects

## Learning routine (60–90 minutes)
- 10 min: read and explain the core concept in your own words
- 15 min: inspect the code example and predict what each property changes
- 25 min: do the challenge and experiment in the live playground
- 10 min: answer the quick check without looking back
- 5 min: write a note: “I learned… / I got stuck on… / Next I will try…”

## Coach's guidance
- Change one property at a time.
- Prefer classes over IDs for reusable styling.
- Learn the box model before chasing spacing bugs.
- Use Flexbox for one-dimensional alignment and Grid for two-dimensional layouts.
- Add media queries when the content needs them.
- Inspect styles with browser DevTools (right-click → Inspect).
- Build a tiny page from scratch after session 8; don't only memorize class names.


## New module: Fix-the-broken-UI
Open `broken-ui.html` to practise six deliberate CSS bugs: spacing, Flexbox, Grid, positioning, typography, and responsive design. Choose a diagnosis, edit CSS in the live editor, reveal hints, check your repair, and read the explanation. Attempts and completed challenges are saved locally in the browser.

New files: `broken-ui.html`, `broken-ui.css`, and `broken-ui.js`.
