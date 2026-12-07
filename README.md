# Tech.Care patient dashboard

Responsive Vue 3 implementation of the supplied Adobe XD design. The dashboard loads Jessica Taylor’s record from the Coalition Technologies API and displays her six most recent monthly blood pressure readings with Chart.js.

## Run locally

Use Node 20.19+, Node 22.13+, or Node 24+.

```sh
npm ci
cp .env.example .env
npm run dev
```

Fill `VITE_API_USER` and `VITE_API_PASS` in `.env` with the credentials supplied in the assessment. Vite reads these during development and building. The HTTP service constructs the Basic Authorization header at runtime. These client-side environment values are included in the built application, so this setup is intended for the supplied assessment API.

```sh
npm run lint
npm run format:check
npm run build
npm run preview
```

The production entry point is `dist/index.html`. Serve `dist` over HTTP with SPA fallback to that file.

## Source layout

- `src/components` contains base, layout, patient, diagnosis, profile, table and lab components.
- `src/services` owns authenticated HTTP requests.
- `src/stores` owns loading/error state and computed patient data.
- `src/utils` contains formatting and data mapping.
- `src/composables` owns Chart.js lifecycle handling.
- `src/styles/abstracts` contains Sass tokens, maps, accessors and mixins.
- `src/styles/base` emits CSS custom properties and shared typography.
- `src/styles/tailwind.css` maps tokens to Tailwind v4 utilities.
- `src/assets` and `public/assets` contain the original artwork used in the interface.
- `design` preserves the source reference and measured XD geometry.

## Design decisions

Desktop layout targets the 1600 × 1195 XD artboard. The supplied PNG is a half-size preview. Manrope is self-hosted. Cards use the measured spacing and radii, while mobile and tablet rearrange the sections to fit readable content. Mobile order is patient profile, diagnosis, and patient list. The original reference has no mobile composition.

The dashboard preserves API readings and diagnoses. Numeric chart values and demographic details can therefore differ from the screenshot. The data layer sorts monthly records and selects the newest six, displayed in chronological order. Patient details are restricted to Jessica Taylor. Other patients appear as sidebar summaries.

The navbar switches between the patient dashboard, a live overview, and availability views for Schedule, Message, and Transactions. URL query parameters preserve navigation through reloads and browser history. The patient list supports search and summary dialogs. The chart offers six-month, twelve-month, and complete-history ranges. Profile details, display preferences, account refresh, and lab information open accessible native dialogs. Display preferences last for the current visit.

The connected API supplies patient records and lab names. Appointment, messaging, billing, and downloadable report data are unavailable. These views explain availability. Loading, failed requests with retry, and a missing Jessica record have explicit states.

## Submission ZIP

Include `src`, `public`, `dist`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `prettier.config.js`, `.prettierignore`, `.gitignore`, `.env.example`, and this `README.md`. Include `design` if source references are requested. Exclude `node_modules`, `.git`, and the local `.env`. Supply the assessment credentials separately when the reviewer needs to rebuild.
