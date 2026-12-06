# Phani Bhamidipati — Profile & Portfolio (`phanikum.github.io/profile`)

Personal profile website and interactive project showcase built with React and Tailwind CSS, deployed to GitHub Pages at `https://phanikum.github.io/profile/`.

## Tech Stack

- **Framework:** React 18 (`react` / `react-dom` `^18.2.0`) via Create React App (`react-scripts` `5.0.1`)
- **Routing:** `react-router-dom` `^7.9.2` using `HashRouter`
- **Styling:**
  - Tailwind CSS `^3.4.18` + PostCSS + Autoprefixer (`tailwind.config.js`, `postcss.config.js`, `src/index.css`) — primarily used in `HomePage.js`
  - Custom CSS (`src/App.css`) — used by `SmartyQuestPage.js`, `AppMartPage.js`, and `Annotations.js`
- **Icons:** `lucide-react` `^0.544.0`
- **Testing:** Jest + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`)

## Routing & Pages

`src/App.js` configures `HashRouter` with three routes (under the `/profile` base path set by `"homepage"` in `package.json`):

| Route | Component | Description |
| :--- | :--- | :--- |
| `/#/` | `src/pages/HomePage.js` | Main profile page (About, Professional Focus & Expertise, Contact & Credentials, Personal Projects, Footer). Self-contained with inline data. |
| `/#/smartyquest` | `src/pages/SmartyQuestPage.js` | Interactive educational quiz app for kids, backed by `QuizService` and `Annotations`. |
| `/#/appmart` | `src/pages/AppMartPage.js` | Static app marketplace prototype with search and category sections, backed by `AppService` and `src/manifest.json`. |

## Directory Structure

```text
profile/
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions: Node 20 -> npm install -> npm run build -> deploy ./build to GitHub Pages on push to main
├── public/
│   ├── index.html              # HTML shell (title: "Phani Bhamidipati")
│   ├── PhaniBhamidipati.pdf    # Resume PDF linked from Contact & Credentials on HomePage
│   ├── samplequizdata.json     # Local fallback quiz dataset for SmartyQuest
│   └── images/
│       ├── phanikum.jpg
│       └── phanikum_small.png
├── src/
│   ├── index.js                # React root entry point (loads index.css and App)
│   ├── App.js                  # HashRouter routes and App.css import
│   ├── App.css                 # Custom styles for SmartyQuest, AppMart, and Annotations
│   ├── index.css               # Tailwind directives (@tailwind base/components/utilities) & base styles
│   ├── manifest.json           # Static app catalog used by AppService / AppMartPage
│   ├── config/
│   │   └── api.js              # SmartyQuest API URLs (AWS API Gateway, local serverless-offline, local JSON), timeout, and dev flag
│   ├── pages/
│   │   ├── HomePage.js         # Active profile landing page (uses Tailwind + lucide-react)
│   │   ├── SmartyQuestPage.js  # Quiz UI, progress bar, scoring, and data source badge
│   │   ├── AppMartPage.js      # Marketplace UI with search and 7 category/top-pick grids
│   │   └── __tests__/
│   │       └── AppMartPage.test.js
│   ├── services/
│   │   ├── quizService.js      # QuizService (GET/POST fetch with timeout, AWS -> local API -> local JSON fallback)
│   │   ├── AppService.js       # Catalog queries, search, top picks, and formatting helpers
│   │   └── __tests__/
│   │       ├── AppService.test.js
│   │       └── quizService.test.js
│   └── components/
│       ├── Annotations.js      # Active: used by SmartyQuestPage (`page="smartyquest"`)
│       ├── About.js            # Legacy/unused by HomePage.js
│       ├── Contact.js          # Legacy/unused by HomePage.js
│       ├── Education.js        # Legacy/unused by HomePage.js
│       ├── Experience.js       # Legacy/unused by HomePage.js
│       ├── Patents.js          # Legacy/unused by HomePage.js
│       ├── PersonalProjects.js # Legacy/unused by HomePage.js
│       ├── Skills.js           # Legacy/unused by HomePage.js
│       └── SmartyQuest.js      # Legacy/unused by HomePage.js
├── SMARTYQUEST_API_SETUP.md    # Detailed SmartyQuest API & Lambda setup documentation
├── package.json
├── package-lock.json
├── postcss.config.js
└── tailwind.config.js
```

## Key Implementation Notes for Future Edits

- **Editing the main profile page:** Update `src/pages/HomePage.js` directly. All bio copy, leadership/technical bullets, `contactLinks`, `projects` (`Noshly`, `SmartyQuest`, `App Mart`), and footer text live inside `HomePage.js`.
- **Legacy components in `src/components/`:** `About.js`, `Contact.js`, `Education.js`, `Experience.js`, `Patents.js`, `PersonalProjects.js`, `Skills.js`, and `SmartyQuest.js` are not currently imported anywhere. Only `Annotations.js` is imported (by `SmartyQuestPage.js`).
- **Resume PDF:** `HomePage.js` downloads `${process.env.PUBLIC_URL}/PhaniBhamidipati.pdf`. Replace `public/PhaniBhamidipati.pdf` to update the hosted resume.
- **SmartyQuest data fetching:** `SmartyQuestPage.js` calls `QuizService.fetchCustomQuizData({ count: 5 })` (`POST /quiz`). Note that in `src/services/quizService.js`, the fallback call inside `fetchCustomQuizData` to `this.fetchQuizData(...)` is currently commented out, whereas `fetchQuizData` implements the full AWS API Gateway -> local API (`http://localhost:3001`) -> `/profile/samplequizdata.json` fallback chain. See `SMARTYQUEST_API_SETUP.md` for details.
- **App Mart catalog:** Driven entirely by `src/manifest.json` via the singleton exported from `src/services/AppService.js`.

## Local Development

```zsh
npm install
npm start
```

- **Local URL:** `http://localhost:3000/profile` (CRA serves under `/profile` due to `"homepage"` in `package.json`)
  - Profile: `http://localhost:3000/profile/#/`
  - SmartyQuest: `http://localhost:3000/profile/#/smartyquest`
  - App Mart: `http://localhost:3000/profile/#/appmart`

## Testing & Build

```zsh
# Run unit/component tests
npm test

# Production build (outputs to ./build)
npm run build
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs on `ubuntu-latest` with Node `20`:
1. `npm install`
2. `npm run build`
3. Uploads `./build` and deploys to GitHub Pages (`https://phanikum.github.io/profile/`).
