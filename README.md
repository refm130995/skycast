# SkyCast

A clean weather app with city autocomplete and a 7-day forecast, built with React and TypeScript. Uses the free Open-Meteo API — no API key required.

**Live demo:** https://refm130995.github.io/skycast/

![React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)

---

## Features

- **City autocomplete** — debounced geocoding search as you type.
- **Current conditions** — temperature, feels-like, humidity and wind.
- **7-day forecast** with WMO weather-code icons.
- **Day / night theme** that follows the selected location's local time.
- Glassmorphism UI, fully responsive, `prefers-reduced-motion` support.

## Implementation notes

| Concern | Approach |
|---------|----------|
| Two-step data flow | Geocode the city → fetch the forecast for its coordinates |
| Async state | Discriminated union `Async<T>` for idle / loading / success / error |
| Race conditions | `AbortController` cancels stale geocode and forecast requests |
| Weather codes | WMO codes mapped to labels + icons in a single lookup table |

## Project structure

```
src/
├── components/
│   └── ForecastRow.tsx
├── api.ts           # geocoding + forecast (Open-Meteo)
├── weatherCodes.ts  # WMO code → label + icon
├── useDebounce.ts
├── types.ts
├── App.tsx
└── index.css
```

## Run locally

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages via GitHub Actions on every push to `main`.
