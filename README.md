# SkillSwap — Student Skill Exchange Platform

> **"Learn Something New. Teach Something You Love."**

SkillSwap is a responsive frontend web application where students can discover skills to learn, share skills they can teach, preview complementary exchanges live, and save their exchange submissions locally in the browser.

Built with React, TypeScript, Vite, Tailwind CSS v4, Lucide React, Framer Motion, and CSS 3D transforms.

---

## Features

- **Interactive 3D Hero Showcase**: Pure-CSS 3D layered card stage with subtle mouse tilt, an interactive 3-pair swap switcher (`Dev ↔ Design`, `Python ↔ Writing`, `Video ↔ Marketing`), and a visible **Pause / Play motion** control respecting reduced-motion preferences.
- **Floating Pill Navigation & Scrollspy**: Detached glass navigation bar on scroll, native scrollspy with `IntersectionObserver` fallback, responsive mobile menu drawer, and a **Search `/`** keyboard shortcut.
- **How It Works**: Three-step visual flow (**Discover**, **Share**, **Exchange**) with inline mini product diagrams and architectural step numerals.
- **Explore Skills Catalog (9 Skills)**:
  - `Web Development`, `UI/UX Design`, `Graphic Design`, `Public Speaking`, `Video Editing`, `Python Programming`, `Photography`, `Digital Marketing`, and `Technical Writing`.
  - Live keyword search across skill names and descriptions, combined with category filter pills (`All`, `Technology`, `Design`, `Communication`, `Creative`, `Business`) displaying real counts.
  - Grid / List view toggle, clickable search hint chips, and a friendly empty state with one-click reset.
  - Accessible native `<dialog>` skill detail modal with clickable complementary pairing previews and one-click **Want to learn this skill** / **I can teach this** pre-fill buttons.
- **Community Bento Section & Discipline Ticker**: Asymmetric Bento layout highlighting the Exchange Loop (`Offer` → `Match` → `Grow`) and a pausable discipline ticker ribbon.
- **Skill Exchange Submission Form (`#join-skillswap`)**:
  - Controlled inputs for **Full name**, **Skill I can teach**, and **Skill I want to learn** (accepts both catalog suggestions via `<datalist>` and custom text).
  - Accessible inline validation (rejects empty/whitespace input, names under 2 characters, and identical teach/learn skills ignoring case).
  - **Swap** button to flip teaching and learning skills in one click.
  - **Live Exchange Preview** updating on every keystroke beside the form on desktop and below it on mobile.
  - Subtle complementary match indicator when the entered pair exists in the catalog's `greatPairings` data.
  - Success confirmation banner after valid submission.
  - **Your Submitted Exchanges** history persisted in browser `localStorage` with individual **Remove** controls and a two-step **Clear All** confirmation.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 + custom CSS 3D transforms & glassmorphism tokens
- **Icons**: Lucide React
- **Animation**: Framer Motion (with `<MotionConfig reducedMotion="user">`)
- **Linting**: Oxlint
- **Persistence & Backend**: Firebase Authentication (Email/Password + Google + password reset), Cloud Firestore, optional Firebase Analytics, plus browser `localStorage` for quick local draft swaps

---

## Firebase Setup

1. Copy `.env.example` to `.env` (never commit `.env` to Git).
2. Paste your Firebase Web App config values from **Firebase Console → Project Settings → General → Your apps** into `.env`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_MEASUREMENT_ID` (optional, enables Analytics when supported by the browser)
3. Enable **Email/Password** and **Google** providers in Firebase Authentication (and add `localhost` plus your live domain under **Authorized domains**).
4. Create a **Cloud Firestore** database and deploy security rules:
   ```bash
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules
   ```

## Local Persistence Note

Exchange submissions are **stored locally in your browser** using the `localStorage` key `skillswap_exchanges`. There is no backend server, database, or user authentication in this app:

- Saved entries persist across page refreshes in the same browser profile.
- Entries are not uploaded to a server or visible to other users.
- If browser storage is blocked or unavailable, the app degrades gracefully and displays a clear session-only notice.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run static linting
npm run lint

# Type-check and build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
skillswap/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CommunitySection.tsx    # Bento layout & pausable discipline ticker
│   │   ├── ExchangePreviewCard.tsx # Real-time Teach/Learn exchange preview
│   │   ├── Footer.tsx              # Brand mark, navigation links, copyright
│   │   ├── Hero.tsx                # 3D floating stage & interactive pair switcher
│   │   ├── HowItWorks.tsx          # 3-step cards with mini product diagrams
│   │   ├── JoinCTA.tsx             # Controlled exchange form & validation
│   │   ├── Logo.tsx                # Custom geometric SVG mark & wordmark
│   │   ├── Navbar.tsx              # Floating pill header, scrollspy, "/" search
│   │   ├── SkillCard.tsx           # 3D tilt skill card (Grid & List views)
│   │   ├── SkillDetailDialog.tsx   # Native <dialog> modal with form pre-fill
│   │   ├── SkillIcon.tsx           # Typed Lucide icon mapper
│   │   ├── SkillsSection.tsx       # Search, category pills, Grid/List toggle
│   │   └── SubmittedExchanges.tsx  # Saved localStorage history & remove/clear
│   ├── data/
│   │   └── skills.ts               # Strongly typed catalog of 9 skills & pairings
│   ├── hooks/
│   │   └── useLocalStorage.ts      # Reusable validated localStorage hook
│   ├── types/
│   │   └── exchange.ts             # Shared TypeScript interfaces & storage key
│   ├── utils/
│   │   ├── exchangeValidation.ts   # Validation, pairing check, date/id helpers
│   │   └── scroll.ts               # Accessible smooth section scroll helper
│   ├── App.tsx                     # Root page state, search shortcut & wiring
│   ├── index.css                   # Tailwind v4 theme, grain, 3D CSS & motion
│   └── main.tsx                    # React entry point
├── index.html
├── package.json
└── vite.config.ts
```

---

## Accessibility & Performance

- Native `<dialog>` modal with `showModal()`, `closedby="any"` light-dismiss fallback, focus return, and `overscroll-behavior: contain`.
- `prefers-reduced-motion` respected across CSS keyframes, smooth scrolling, and Framer Motion.
- Visible Pause/Play controls on persistent Hero and ticker animations.
- Accessible labels, `aria-invalid`, `aria-describedby`, `aria-live` status updates, and keyboard-navigable controls throughout.
