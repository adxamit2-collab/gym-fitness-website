# PowerHouse Gym — Fitness Website

A bold, dark-themed gym website built with **React + TypeScript + Vite**, featuring membership plans, a weekly class schedule, and a working BMI calculator.

## 🔗 Live Demo

**[▶ View the live website](https://adxamit2-collab.github.io/gym-fitness-website/)**

## Features

- Full-screen hero with strong call-to-action
- Membership pricing rendered from typed data (`src/data/plans.ts`), with a highlighted popular plan
- Weekly class schedule table rendered from data, including open-gym-only days
- Interactive BMI calculator with React state — instant result and category (Underweight / Healthy / Overweight / Obese) plus input validation
- Fully responsive layout

## Tech Stack

- React 19
- TypeScript
- Vite
- Plain CSS (no UI libraries)

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (default http://localhost:5173).

For a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx       # Sticky top navigation
│   ├── Hero.tsx         # Hero section with call-to-action
│   ├── PricingPlans.tsx # Membership plan cards
│   ├── Schedule.tsx     # Weekly class schedule table
│   ├── BmiCalculator.tsx# BMI calculator with useState
│   └── Footer.tsx
├── data/
│   └── plans.ts         # Pricing plans + class schedule data
├── types.ts             # PricingPlan, ClassSession, BmiResult
├── App.tsx              # Page composition
├── main.tsx             # App entry point
└── index.css            # Global styles (dark / lime theme)
```

Deployed automatically to GitHub Pages via the workflow in `.github/workflows/deploy.yml` on every push to `main`.
