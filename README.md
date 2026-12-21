# AI Business Model Growth Maximization

A responsive, static single-page web application built with React, Vite, TypeScript, and Tailwind CSS. No external AI API calls are made; all content is static, and quiz questions are loaded from `public/questions.json`.

## Pages

- **Home** — One-paragraph executive summary, direct navigation cards to each section, and a 2025–2026 six-department benchmark snapshot derived from the reference dataset.
- **Growth Factors** — Eight factor cards showing the factor name, how it lifts growth, a grounded example, and an interactive status badge (`Strong`, `Needs attention`, `Weak`, `Not started`) editable via dropdown and saved in `localStorage`.
- **Employee Roles** — Five team group cards outlining each group's role and daily actions, followed by an interactive five-habit checklist saved in `localStorage`.
- **Management Actions** — Seven management action cards detailing what management does and the sign it is working, followed by the six-step connected growth cycle (`Set goal` → `Train` → `Run` → `Measure` → `Review` → `Adjust`).
- **Colour Key** — Full reference for all five status colours and three section colours with names, hex codes, copy controls, and accessibility guidance (never relying on colour alone).
- **Quiz** — Loads questions from `/questions.json`, shuffles options on every question load (the correct option is stored first in JSON), shows one question at a time with a progress bar, instant green/red feedback with explanations, final score, per-section score summary, and a Restart button.

## Colour Key

### Status Colours
| Colour | Hex Code | Label | Meaning |
| --- | --- | --- | --- |
| Green | `#16A34A` | Strong | Meeting or exceeding target; ready to scale |
| Amber | `#F59E0B` | Needs attention | Progressing, below full target; requires coaching or tuning |
| Red | `#DC2626` | Weak | Underperforming or at risk; needs corrective action |
| Blue | `#2563EB` | Information | Neutral guidance, context, definitions, or links |
| Grey | `#6B7280` | Not started | Baseline not yet launched or awaiting measurement |

### Section Colours
| Section | Colour | Hex Code |
| --- | --- | --- |
| Growth Factors | Navy | `#1E3A8A` |
| Employee Roles | Teal | `#0F766E` |
| Management Actions | Purple | `#6D28D9` |

## Local Development & Deployment

```bash
npm install
npm run dev
npm run build
```

For Vercel deployment: import the `ai-growth-maximization` repository with Vite settings (`npm run build`, output directory `dist`).
