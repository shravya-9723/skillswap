<div align="center">

# 🔄 SkillSwap

### Student-to-Student Skill Exchange Platform

> **"Learn Something New. Teach Something You Love."**

I built **SkillSwap** as a full-stack peer learning platform where students can discover skills, share what they already know, find complementary exchange partners, send and manage exchange requests, bookmark opportunities, and track shared learning goals.

<p align="center">
  <a href="https://skillswap01-lol6z68ql-shravyas-projects-2786a280.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo on Vercel" />
  </a>
  <a href="https://github.com/shravya-9723/skillswap">
    <img src="https://img.shields.io/badge/Source%20Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7.1-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Firebase-13.5-FFCA28?style=flat-square&logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Framer%20Motion-15.0-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Oxlint-1.98-F7DF1E?style=flat-square&logo=oxc&logoColor=black" alt="Oxlint" />
</p>

</div>

---

## 📑 Table of Contents

- [About SkillSwap](#-about-skillswap)
- [Live Demo & Recent Updates](#-live-demo--recent-updates)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Firestore Collections & Security Rules](#-firestore-collections--security-rules)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [Firebase Setup](#-firebase-setup)
- [Deployment on Vercel](#-deployment-on-vercel)
- [Scripts & Verification](#-scripts--verification)
- [Accessibility & Design Highlights](#-accessibility--design-highlights)
- [Author](#-author)
- [Acknowledgements](#-acknowledgements)

---

## 💡 About SkillSwap

### The Problem
Students often have valuable practical skills — coding, design, public speaking, photography, video editing, or technical writing — while struggling to learn complementary disciplines on their own. Formal courses can feel passive and expensive, while finding a peer who genuinely wants to trade knowledge is usually scattered across group chats and forums.

### The Solution
I designed **SkillSwap** to make peer-to-peer skill exchange structured, clear, and approachable:

1. **Discover** what a skill involves — complete with learning topics, practical abilities, beginner project ideas, and difficulty level.
2. **Share & Match** by publishing what you can teach and what you want to learn, then discovering compatible students through deterministic bidirectional matching.
3. **Exchange & Track Progress** by managing requests (`pending` → `accepted` / `rejected` / `cancelled`) and tracking shared learning milestones once an exchange is accepted.

If Firebase credentials are not configured in a local environment, the app gracefully degrades into a clearly labeled **local draft mode** for the quick exchange form (`localStorage`) rather than breaking or displaying fabricated users.

---

## 🌐 Live Demo & Recent Updates

- **Live Website:** [https://skillswap01-lol6z68ql-shravyas-projects-2786a280.vercel.app/](https://skillswap01-lol6z68ql-shravyas-projects-2786a280.vercel.app/)
- **GitHub Repository:** [https://github.com/shravya-9723/skillswap](https://github.com/shravya-9723/skillswap)

### Recent Deployment & Integration Milestones
- Deployed **SkillSwap** to **Vercel**.
- Completed Firebase Authentication (Email/Password, Google sign-in, and password reset) and Cloud Firestore integration.
- Added Firebase project configuration (`firebase.json`, `.firebaserc`) and hardened `firestore.rules`.
- Configured the live Firebase authorized domain for authentication flows.
- Confirmed the project source is versioned cleanly on GitHub (`main` branch) without exposing `.env` secrets.

---

## ✨ Key Features

### 🎨 Skill Discovery & Interactive Landing Experience
| Feature | What It Does |
| --- | --- |
| **3D Interactive Hero Stage** | Pure-CSS 3D layered card showcase with subtle mouse tilt, interactive 3-pair swap switcher (`Dev ↔ Design`, `Python ↔ Writing`, `Video ↔ Marketing`), dashed connector curves, and a visible **Pause / Play motion** control. |
| **Floating Pill Navigation** | Detached glass header on scroll, native CSS `scroll-target-group` scrollspy with `IntersectionObserver` fallback, mobile drawer menu, and a global **`/`** keyboard shortcut to jump to skill search. |
| **How It Works** | Connected 3-step guide (**Discover**, **Share**, **Exchange**) with inline mini UI diagrams and architectural numerals. |
| **9 Detailed Skill Guides** | Full structured learning guides for `Web Development`, `UI/UX Design`, `Graphic Design`, `Public Speaking`, `Video Editing`, `Python Programming`, `Photography`, `Digital Marketing`, and `Technical Writing`. |
| **Rich Skill Detail Modal** | Native `<dialog>` preview displaying **Overview**, **What you'll learn**, **Practical abilities**, **Beginner-friendly project ideas**, **Difficulty & Format**, **Who should learn it**, clickable **Related skills**, and **`Learn This Skill`** / **`I Can Teach This`** form pre-fill buttons. |
| **Search, Filters & Views** | Live keyword search (name + description), combined category pills with real counts (`All`, `Technology`, `Design`, `Communication`, `Creative`, `Business`), clickable search hints, **Grid / List** layout toggle, and friendly empty state with one-click reset. |
| **Community Bento & Ticker** | Asymmetric Bento layout highlighting the Exchange Loop (`Offer` → `Match` → `Grow`) and a pausable discipline ticker ribbon (no fabricated testimonials or stats). |
| **Local Exchange Draft Form** | Controlled form on `#join-skillswap` with catalog `<datalist>` suggestions, custom skill support, **Swap** button, real-time preview card, catalog complementary match hint, validation, and browser `localStorage` draft history with individual remove and two-step clear confirmation. |

### 🔐 Multi-User Student Workspace (Firebase-Backed)
| Feature | What It Does |
| --- | --- |
| **Student Authentication** | Email/password registration and sign-in, **Google Sign-In** (`signInWithPopup`), email **password reset**, persisted auth sessions (`onAuthStateChanged`), validation, loading indicators, and friendly error mapping. |
| **Student Profiles** | Public profile creation and editing (`displayName`, `bio`, `teachSkills`, `learnSkills`, `experienceLevel`, `learningFormat`, `availability`, optional `https://` `photoUrl`). Emails stay private and are never written to public profile documents. |
| **Explore Exchanges** | Publish, browse, and delete your own listings. Search and filter live Firestore listings by **skill/student**, **category**, **experience level**, and **learning format**. View other students' public profiles. |
| **Deterministic Skill Matching** | Bidirectional skill comparison (`teach ↔ learn`) normalizing case and whitespace, supporting custom skills, excluding the current user, deduplicating entries, and explaining exact compatibility reasons (**Mutual Match** vs **Skill Overlap**). |
| **Exchange Request Lifecycle** | Send requests with optional notes. Recipients can **Accept** or **Reject** incoming pending requests; senders can **Cancel** pending sent requests. Deterministic IDs prevent duplicate requests, and self-requests are blocked. |
| **Bookmarks (Saved Exchanges)** | Save and unsave interesting exchange listings across sessions via deterministic `{userId}__{listingId}` records with a dedicated **Saved** view. |
| **Learning Goals & Milestones** | For accepted exchanges, participants can create learning goals, add or toggle milestones complete, view an overall completion progress bar, and remove goals they own. |
| **Private Listing Reports** | Authenticated users can report listings (`reason` + optional `explanation`). Reports are strictly **create-only** from the client and cannot be read, updated, or deleted publicly. |

---

## 🛠 Technology Stack

| Layer | Technology | Version (from `package.json`) |
| --- | --- | --- |
| **UI Library** | React / React DOM | `^19.3.1` |
| **Language** | TypeScript | `~7.1.2` |
| **Build Tool** | Vite (`@vitejs/plugin-react`) | `^8.4.5` (`^6.3.1`) |
| **Styling** | Tailwind CSS (`@tailwindcss/vite`) + custom CSS 3D & glass tokens | `^4.3.5` |
| **Animations** | Framer Motion | `^15.0.3` |
| **Icons** | Lucide React | `^1.96.0` |
| **Auth, DB & Analytics** | Firebase Web SDK (Authentication, Cloud Firestore, Analytics when supported) | `^13.5.1` |
| **Linting** | Oxlint | `^1.98.0` |
| **Hosting** | Vercel | — |

---

## 🏗 System Architecture

The UI layer stays cleanly separated from Firebase SDK calls through `AuthContext` and dedicated service modules under `src/services/`. The multi-user workspace (`WorkspaceSection`) is lazy-loaded via `React.lazy` and `Suspense` to keep the initial landing bundle lighter.

```mermaid
flowchart TB
    Browser["Student Browser Client"]
    App["App.tsx (Hash View Routing + Modal State)"]

    subgraph UI["React Component Layer"]
        Landing["Landing Sections<br/>(Hero, HowItWorks, SkillsSection, Community, Footer)"]
        LocalDraft["Local Exchange Draft Form<br/>(JoinCTA + ExchangePreviewCard + SubmittedExchanges)"]
        Workspace["Lazy-Loaded WorkspaceSection<br/>(Exchanges, Matches, Requests, Saved, Profile)"]
        Dialogs["Native Dialog Modals<br/>(SkillDetail, Auth, PublicProfile, Report)"]
    end

    subgraph Logic["State, Context & Pure Utilities"]
        AuthCtx["AuthContext & useAuth"]
        Match["matching.ts<br/>(Deterministic Bidirectional Matcher)"]
        LocalHook["useLocalStorage.ts<br/>(skillswap_exchanges)"]
        SkillsData["skills.ts<br/>(9 Detailed Skill Guides)"]
    end

    subgraph Services["Firebase Service Layer"]
        AuthSvc["authService.ts"]
        ProfSvc["profileService.ts"]
        ExSvc["exchangeService.ts"]
        FbLib["lib/firebase.ts"]
    end

    subgraph Firebase["Firebase Backend"]
        FbAuth["Firebase Authentication<br/>(Email/Password + Google + Reset)"]
        Firestore["Cloud Firestore<br/>(Enforced by firestore.rules)"]
        Analytics["Firebase Analytics<br/>(Optional, browser-supported only)"]
    end

    Browser --> App
    App --> Landing
    App --> LocalDraft
    App --> Workspace
    App --> Dialogs

    Landing --> SkillsData
    Dialogs --> SkillsData
    LocalDraft --> LocalHook
    Workspace --> Match
    Workspace --> AuthCtx

    AuthCtx --> AuthSvc
    AuthCtx --> ProfSvc
    Workspace --> ExSvc
    Workspace --> ProfSvc

    AuthSvc --> FbLib
    ProfSvc --> FbLib
    ExSvc --> FbLib

    FbLib --> FbAuth
    FbLib --> Firestore
    FbLib -. "when supported" .-> Analytics
```

---

## 🔒 Firestore Collections & Security Rules

All multi-user data is protected by [`firestore.rules`](firestore.rules) with strict authentication, schema allow-lists, field validation, server timestamp enforcement (`request.time`), immutable field checks, and a default-deny catch-all rule.

| Collection | Document ID Strategy | Access Rules Summary |
| --- | --- | --- |
| `users` | `{userId}` (Auth UID) | Authenticated read; owner-only create/update/delete. No email or private PII fields allowed. |
| `exchangeListings` | Auto-generated ID | Authenticated read; signed-in create with `ownerId == uid`; owner-only update/delete (`ownerId` & `createdAt` immutable). |
| `exchangeRequests` | Deterministic `{listingId}__{senderId}` | Participant-only read (`senderId` or `recipientId`). Sender creates `pending` (no self-requests, verifies target listing exists). Strict one-way transitions from `pending`: recipient → `accepted`/`rejected`, sender → `cancelled`. Deletes denied. |
| `bookmarks` | Deterministic `{userId}__{listingId}` | Owner-only read/create/delete (verifies listing exists). Updates denied. |
| `learningGoals` | Auto-generated ID | Participant-only read/update; create verifies referenced request is `accepted` with matching participant UIDs; owner-only delete. |
| `reports` | Auto-generated ID | Authenticated create only (verifies listing exists). **All reads, updates, and deletes denied** from clients. |

---

## 📁 Project Structure

```text
skillswap/
├── public/
│   └── favicon.svg                 # Custom geometric SkillSwap favicon
├── src/
│   ├── components/
│   │   ├── workspace/              # Multi-user Firebase workspace views & dialogs
│   │   │   ├── AuthDialog.tsx      # Email/password, Google sign-in & password reset modal
│   │   │   ├── ExploreExchangesView.tsx # Publish, browse, filter & request listings
│   │   │   ├── FirebaseNotice.tsx  # Honest setup guide when env vars are missing
│   │   │   ├── MatchesView.tsx     # Deterministic compatible student matches
│   │   │   ├── ProfileView.tsx     # Create/edit authenticated student profile
│   │   │   ├── PublicProfileDialog.tsx # Read-only public student profile modal
│   │   │   ├── ReportListingDialog.tsx # Write-only listing moderation report modal
│   │   │   ├── RequestsView.tsx    # Sent/received requests & learning goals tracker
│   │   │   ├── SavedExchangesView.tsx # Bookmarked exchange listings view
│   │   │   └── WorkspaceSection.tsx # Lazy-loaded hub coordinating workspace data
│   │   ├── CommunitySection.tsx    # Bento layout & pausable discipline ticker
│   │   ├── ExchangePreviewCard.tsx # Real-time Teach/Learn draft preview card
│   │   ├── Footer.tsx              # Brand mark, navigation links & copyright
│   │   ├── Hero.tsx                # 3D CSS hero stage & interactive pair switcher
│   │   ├── HowItWorks.tsx          # 3-step cards with inline mini diagrams
│   │   ├── JoinCTA.tsx             # Controlled local draft form & validation
│   │   ├── Logo.tsx                # Custom SVG logo mark & wordmark
│   │   ├── Navbar.tsx              # Floating pill nav, scrollspy, "/" shortcut & auth trigger
│   │   ├── SkillCard.tsx           # 3D tilt skill card (Grid & List views)
│   │   ├── SkillDetailDialog.tsx   # Sectioned 9-skill modal with pre-fill actions
│   │   ├── SkillIcon.tsx           # Typed Lucide icon mapper
│   │   ├── SkillsSection.tsx       # Search, category pills, hints & Grid/List toggle
│   │   └── SubmittedExchanges.tsx  # Saved local draft history with remove/clear
│   ├── context/
│   │   ├── AuthContext.tsx         # AuthProvider wrapping Firebase Auth & profile state
│   │   └── useAuth.ts              # Shared context & useAuth() hook
│   ├── data/
│   │   └── skills.ts               # Strongly typed catalog of 9 complete skill guides
│   ├── hooks/
│   │   └── useLocalStorage.ts      # Reusable validated localStorage persistence hook
│   ├── lib/
│   │   └── firebase.ts             # Env-based Firebase App, Auth, Firestore & Analytics init
│   ├── services/
│   │   ├── authService.ts          # Register, login, Google popup, reset & error mapping
│   │   ├── exchangeService.ts      # Listings, requests, bookmarks, goals & reports CRUD
│   │   └── profileService.ts       # Public student profile reads & writes
│   ├── types/
│   │   ├── exchange.ts             # Local draft form types & storage key
│   │   └── platform.ts             # Multi-user domain types & view union
│   ├── utils/
│   │   ├── exchangeValidation.ts   # Draft validation, catalog pairing check & helpers
│   │   ├── matching.ts             # Deterministic bidirectional matching engine
│   │   └── scroll.ts               # Accessible smooth section scroll helper
│   ├── App.tsx                     # Root routing (#/exchanges, etc.), state & lazy hub
│   ├── index.css                   # Tailwind v4 theme, grain texture, 3D CSS & motion
│   └── main.tsx                    # React entry point
├── .env.example                    # Placeholder template for Firebase env variables
├── .firebaserc                     # Default Firebase project alias
├── .gitignore                      # Ignores .env, node_modules, dist, logs & editor files
├── .oxlintrc.json                  # Oxlint configuration
├── firebase.json                   # Points Firebase CLI to firestore.rules
├── firestore.rules                 # Production-style Firestore security rules
├── index.html                      # HTML entry with Google Fonts & metadata
├── package.json                    # Dependencies & npm scripts
├── tsconfig.json                   # TypeScript project references
├── tsconfig.app.json               # App TypeScript compiler config
├── tsconfig.node.json              # Node/Vite TypeScript compiler config
└── vite.config.ts                  # Vite + Tailwind v4 + COOP popup header config
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (modern LTS / v20+ recommended) and **npm**
- A **Firebase** project (optional for browsing the landing page and local draft form; required for multi-user features)

### Local Installation

```bash
# 1. Clone the repository
git clone https://github.com/shravya-9723/skillswap.git

# 2. Move into the project directory
cd skillswap

# 3. Install dependencies
npm install

# 4. Copy the environment template and add your Firebase Web App config
cp .env.example .env

# 5. Start the Vite development server
npm run dev
```

On Windows PowerShell, step 4 is:

```powershell
Copy-Item .env.example .env
```

The development server runs at `http://localhost:5173/` by default.

---

## 🔑 Environment Configuration

I configured Firebase strictly through Vite environment variables so no credentials are hardcoded in source files. `.env` is listed in `.gitignore` and must never be committed.

Create a local `.env` file using the placeholder template in [`.env.example`](.env.example):

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

| Variable | Required | Purpose |
| --- | :---: | --- |
| `VITE_FIREBASE_API_KEY` | Yes | Firebase Web API key from Project Settings |
| `VITE_FIREBASE_AUTH_DOMAIN` | Yes | Firebase Auth domain (`<project-id>.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | Yes | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Recommended | Firebase storage bucket (`<project-id>.firebasestorage.app`) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Recommended | Firebase sender ID |
| `VITE_FIREBASE_APP_ID` | Yes | Firebase Web App ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Optional | Enables Firebase Analytics when supported by the browser |

> **Note:** Never commit `.env` or share private keys publicly. When deploying, add these same variables in your hosting platform's environment settings.

---

## 🔥 Firebase Setup

To enable authentication, profiles, listings, matching, requests, bookmarks, learning goals, and listing reports on your own Firebase project:

1. **Create a Firebase project** in the [Firebase Console](https://console.firebase.google.com/) and register a **Web App** to copy the `VITE_FIREBASE_*` config values into `.env`.
2. **Enable Authentication providers** under **Authentication → Sign-in method**:
   - **Email/Password** (supports registration, login, and password reset emails)
   - **Google** (uses `GoogleAuthProvider` with `signInWithPopup`)
3. **Configure Authorized Domains** under **Authentication → Settings → Authorized domains**:
   - Keep `localhost` for local testing.
   - Add your deployed Vercel/custom domain (domain only — without `https://` or paths).
4. **Create Cloud Firestore** in Production Mode.
5. **Deploy the security rules** included in this repository:
   ```bash
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules
   ```
6. **Restart the dev server** (`npm run dev`) after modifying `.env`.

> **COOP Popup Note:** `vite.config.ts` sets `Cross-Origin-Opener-Policy: same-origin-allow-popups` on both `server` and `preview` so Google sign-in popups communicate cleanly back to `localhost`. For best results, test Google sign-in in a regular Chrome or Edge window rather than an embedded editor preview pane.

---

## ☁️ Deployment on Vercel

The project is deployed on **Vercel**:
- **Live URL:** [https://skillswap01-lol6z68ql-shravyas-projects-2786a280.vercel.app/](https://skillswap01-lol6z68ql-shravyas-projects-2786a280.vercel.app/)

To deploy your own copy on Vercel:
1. Push your repository to GitHub (ensuring `.env` is ignored).
2. Import the repository in [Vercel](https://vercel.com/).
3. Use the Vite defaults:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add all required `VITE_FIREBASE_*` environment variables under **Project Settings → Environment Variables**.
5. Deploy and copy your live domain into **Firebase Console → Authentication → Settings → Authorized domains**.
6. Note that if your deployment uses a team preview URL with Vercel Deployment Protection enabled, make sure your public production domain is accessible to visitors.

---

## 🧪 Scripts & Verification

The following npm scripts are defined in [`package.json`](package.json):

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server (`http://localhost:5173/`). |
| `npm run lint` | Runs **Oxlint** static analysis across the project. |
| `npm run build` | Runs TypeScript project build (`tsc -b`) followed by `vite build` into `dist/`. |
| `npm run preview` | Serves the compiled production `dist/` bundle locally for final verification. |

> There is no automated unit-test runner configured in `package.json`; I verify changes through `npm run lint`, `npm run build`, and manual browser/device checks across desktop (`1440px`), tablet (`768px`), and mobile (`375px`) viewports.

---

## ♿ Accessibility & Design Highlights

- **Reduced-Motion Support:** Persistent CSS keyframe animations opt in via `@media (prefers-reduced-motion: no-preference)`, and Framer Motion is wrapped in `<MotionConfig reducedMotion="user">`.
- **Visible Motion Controls:** Both the Hero 3D stage and the Community discipline ticker provide keyboard-accessible **Pause / Play** toggles.
- **Native `<dialog>` Modals:** Skill details, Auth, Student Profiles, and Reports use the native `<dialog>` element opened with `showModal()`, `closedby="any"` light-dismiss fallback, and `overscroll-behavior: contain`.
- **Scrollspy & Keyboard Navigation:** Skip-to-content link, `aria-current` synced with scrollspy, `aria-invalid` / `aria-describedby` form validation, and global **`/`** search shortcut.
- **Responsive Layout:** Tested across mobile (`375px`), tablet (`768px`), and desktop (`1440px`) viewports with zero intentional horizontal overflow and clean stacked layouts.

---

## 👩‍💻 Author

**Shravya Palegarthuli**
- **GitHub:** [https://github.com/shravya-9723](https://github.com/shravya-9723)
- **Project:** [SkillSwap](https://github.com/shravya-9723/skillswap)

---

## 🙌 Acknowledgements

- [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/), and [Tailwind CSS](https://tailwindcss.com/) for the frontend foundation.
- [Firebase](https://firebase.google.com/) for Authentication, Cloud Firestore, and optional Analytics.
- [Framer Motion](https://www.framer.com/motion/) and [Lucide Icons](https://lucide.dev/) for smooth motion and crisp iconography.
- [Vercel](https://vercel.com/) for hosting and deployment.

---

<div align="center">

Built with curiosity, clean architecture, and peer-to-peer learning in mind.

</div>
