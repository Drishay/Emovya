# Emovya — Frontend Implementation Notes

## Current branch

`development-v1`

## What is included

The React frontend now contains these page states:
- **Home:** hero with selectable six-category emotion wheel, product introduction, Express / Understand / Reflect steps, Learning Hub preview, Emotion AI preview, reflection reminder and responsible-use footer.
- **Learn:** interactive six-category emotion wheel, structured emotion details, searchable/filterable learning topics, simplified emotion-formation flow and a short knowledge quiz.
- **Emotion AI:** text input, character count, suggested prompts, validation and a result navigation flow.
- **Result:** primary possible signal, additional keyword matches, explanation, save action and explicit demo warning.
- **Reflections:** session-only saved reflection list and empty state.
- **Login / Sign up:** frontend forms and navigation; authentication is not connected.

Navigation uses client-side page state at this stage. A routing library and URL-based routes can be introduced when the page structure stabilizes.

## Important: AI is not connected

The current Emotion AI interaction is a **frontend-only demonstration**. It uses simple keyword matching to create a preview result. It does not call Flask, Transformers, PyTorch or a hosted model. Demo results are explicitly labelled in the interface and must not be described as real AI inference.

Saved reflections are held in React component state only. They disappear when the page is reloaded. Login and signup forms are visual prototypes and do not create accounts.

Do not use the demo classifier for real decisions or treat its output as an assessment of a person's emotional state.

## Source organization

Current intended source layout:

```text
src/
├── App.jsx
├── main.jsx
└── styles/
    └── styles.css
```

- `main.jsx` imports React, ReactDOM, the root App component and `./styles/styles.css`.
- `App.jsx` contains the page-state navigation, frontend interactions and page components.
- `styles/styles.css` contains global design tokens, component styles, responsive breakpoints and reduced-motion behavior.

The previous `src/styles.css` root-level stylesheet was removed after the migration.

## Blank-screen issue addressed

The reported browser error was `React is not defined` in `App.jsx`. The page implementation now explicitly imports React:

```jsx
import React, { useMemo, useState } from 'react';
```

This supports the JSX runtime in the current setup and resolves the reported missing React identifier. The entry point imports the stylesheet from the new folder.

## Run and verify locally

From the repository root:

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal (typically `http://localhost:5173`).

Then run:

```bash
npm run build
npm run preview
```

Check the browser console and terminal for runtime errors. A successful build verifies compilation but does not replace browser testing.

## Manual frontend test checklist

- [ ] Home page renders without a blank screen.
- [ ] Sticky navigation remains visible while scrolling.
- [ ] Mobile menu opens and closes.
- [ ] All navigation destinations load their page states.
- [ ] Emotion wheel category selection updates the selected state.
- [ ] Learning topic search and category filters work.
- [ ] Learning topic selection updates the reader.
- [ ] Quiz answers provide feedback and the final score works.
- [ ] Emotion AI prevents empty submissions and counts characters.
- [ ] Result page clearly identifies keyword matching as demo-only.
- [ ] Save reflection adds an item to the session list.
- [ ] Login/signup forms clearly state that authentication is not connected.
- [ ] Layout is checked at desktop, tablet and mobile widths.
- [ ] Keyboard focus is visible and reduced-motion preference is respected.

## Next frontend/backend integration work

1. Split page components into dedicated files as the app grows.
2. Add a routing solution and persistent URL paths.
3. Add frontend component tests.
4. Implement Flask health and emotion-analysis endpoints.
5. Replace keyword matching with real model inference only after model selection and evaluation.
6. Connect authentication and reflection persistence only after backend security is implemented.
7. Keep demo mode visually distinct until real services are connected.


## UI revision — December 2026

The frontend has been revised in response to the design review.

### Visual system
- Increased contrast in typography, navigation, buttons, borders and supporting text.
- Strengthened the sage-green palette and emotion-family colors.
- Tightened interior-page vertical rhythm and improved card definition.
- Added clearer active navigation styling.

### Learning Hub
- The wheel now presents eight emotion families inspired by Plutchik's emotion wheel: Joy, Trust, Fear, Surprise, Sadness, Disgust, Anger and Anticipation.
- The wheel includes three intensity controls (Milder, Core, Intense), clickable emotion-family labels and a rotation slider.
- Selecting a family updates the accompanying description, possible triggers, bodily signals, related emotions and general response ideas.
- The learning topics now use native expandable disclosure sections. Multiple sections can remain open simultaneously.
- The topic search and category filters remain available.

**Model note:** This is a simplified educational adaptation inspired by Plutchik's model, not a clinical instrument or an exact reproduction of every emotion taxonomy. The intensity labels are illustrative and should not be interpreted as measured emotional intensity.

### Emotion AI
- The main writing experience is now full-width; the separate prompt/information sidebar has been removed.
- The explanatory reassurance is included in the page introduction and responsible-use text.

### Account and reflections navigation
- Reflections have been removed from the public primary navigation.
- A profile menu appears in the header after simulated sign-in and contains Profile, My Reflections and Log out.
- The profile page links to the reflections page.
- Saving a result prompts a signed-out visitor to log in.
- The login flow currently simulates a signed-in session in React. It does not authenticate a real user, protect data, or persist across reloads. Backend authentication and authorization remain required before release.

### Active navigation
- The current top-level page is visually highlighted.
- The Result page highlights Emotion AI because it is part of that flow.
