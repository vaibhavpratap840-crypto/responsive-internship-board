# Responsive Internship Board

An accessible, framework-free internship listing interface built with semantic **HTML5**, responsive **CSS Grid/Flexbox**, and **vanilla JavaScript**.

## Live Demo
- **Deployed Preview URL:** `https://vaibhavpratap840-crypto.github.io/responsive-internship-board/` *(update after enabling GitHub Pages)*

## Key Features
- **Responsive Layout (Mobile, Tablet, Desktop):** Single-column cards on mobile, 2-column grid on tablets (`>= 640px`), and 3-column grid on desktop (`>= 960px`) without any CSS or JS framework.
- **Live Search & Multi-Filter:** Filter internships in real time by keyword (title, company, location, or skill), domain, work mode (`Remote`, `Hybrid`, `On-site`), and saved bookmarks.
- **Complete UI States:** Dedicated loading spinner, empty-results state with one-click filter reset, and an error state with a working retry flow (plus a "Test error state" trigger for reviewers).
- **Accessibility First:**
  - Semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
  - Skip-to-content link and visible keyboard focus rings (`:focus-visible`).
  - Explicit `<label for="...">` associations for all form inputs and `aria-live="polite"` status announcements.
  - Keyboard-accessible details modal (`Escape` to close, focus restored to triggering button).

## Project Structure
```text
responsive-internship-board/
├── index.html
├── styles.css
├── app.js
├── data/
│   └── internships.json
└── README.md
```

## Running Locally
1. Clone or download this repository.
2. Start a simple local server (or use VS Code Live Server):
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser. *(Opening `index.html` directly also works via the built-in fallback dataset.)*

## Screenshots
> Add your desktop and mobile screenshots here after opening the deployed preview (e.g., `screenshots/desktop.png` and `screenshots/mobile.png`).
