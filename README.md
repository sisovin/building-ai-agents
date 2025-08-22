# Building AI Agents — Guide & Dashboard

A practical, example-driven project that demonstrates how to design and build AI agents — from concept to a deployable web dashboard. The repository includes a two-language (Khmer / English) UI, documentation, and an example content dashboard.

## Project purpose

This project documents and demonstrates the key concepts required to build AI agents: the LLM "brain", memory, and tools. It includes a small React + Tailwind web UI to preview bilingual content and act as a lightweight dashboard for agent-related content and controls.

## Features

- Two-language dashboard (Khmer left / English right) with copy and open actions
- Responsive, accessible UI built with React and Tailwind CSS
- Example content and structured documentation (see `docs/roadmap.md`)
- Copy-to-clipboard and internal-scrollable card bodies for long content

## Tech stack

- React + TypeScript
- Vite (dev server and build)
- Tailwind CSS for styling (pre-built `src/App.css` in this repo)
- React Router for navigation

## Files & structure (high level)

- `src/pages/MainPage.tsx` — two-language dashboard UI
- `src/pages/KhmerPage.tsx` — Khmer content page
- `src/pages/EnglishPage.tsx` — English content page
- `src/App.tsx` — app routes
- `src/main.tsx` — app entry + BrowserRouter
- `src/index.css` / `src/App.css` — global and Tailwind styles
- `docs/roadmap.md` — comprehensive step-by-step guide for building AI agents

## Quick start — install and run

1. Install dependencies

   ```bash
   npm install
   ```

2. Run the dev server

   ```bash
   npm run dev
   # or npm start if configured
   ```

3. Open http://localhost:5173 (Vite default) in your browser

Notes: If your project uses a different port the terminal will show it when running the dev server.

## Build for production

```bash
npm run build
npm run preview
```

## Tailwind and styling notes

- Tailwind JIT removes unused classes unless they appear in source files or are safelisted in the config. Avoid relying on arbitrary classes that may be stripped by your build (for example `grid-cols-[2fr_3fr]`) unless you add them to the `safelist` in `tailwind.config.js`.
- The project uses clear utility classes such as `grid`, `grid-cols-1`, `lg:grid-cols-2`, `min-w-0`, and `flex-1` to ensure consistent behavior across builds.

## Fonts & icons

To ensure Khmer text renders correctly, add a Khmer-capable font (Noto Sans Khmer or Khmer OS) to `index.html` or import it in your global CSS. Add Font Awesome or another icon set if icons are missing.

Example (add to `index.html` head):

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
/>
<link
  href="https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer&display=swap"
  rel="stylesheet"
/>
```

Then use `.khmer-text { font-family: 'Noto Sans Khmer', ... }` in your CSS.

## App routes

- `/` — Main dashboard (two-language)
- `/khmer` — Khmer page
- `/english` — English page

## How this relates to the roadmap

See `docs/roadmap.md` for the full, step-by-step conceptual guide. Key sections:

- Understanding AI agents and how they differ from automation
- The three core components: LLM (brain), memory, tools
- Guardrails and safety for production workflows
- Practical setup using visual tooling (N8N) and integrating APIs (OpenAI, weather, Google services)
- Prompt design, testing, and iterative improvement

## Development tips

- If the layout looks different between static HTML and the React app, check global CSS (e.g., any `body { display:flex; justify-content:center }`) and Tailwind build output. The repository previously had `body` centering which constrained layout — ensure the body uses normal document flow for full-width designs.
- Use `min-w-0` on flex/grid children to allow shrinking and internal scrolling.

## Contribution

Contributions, bug reports and pull requests are welcome. Suggested workflow:

1. Fork the repo
2. Create a feature branch
3. Add tests / changes
4. Open a PR with a short description of the change

## License

Specify an appropriate open source license for your project (MIT, Apache-2.0, etc.). Add `LICENSE` file to the repo.

---