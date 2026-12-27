# Emovya — Development Roadmap

This roadmap follows the phases in the original project brief and records the current implementation checkpoint. Complete and verify one meaningful phase at a time.

## Current checkpoint

**Phase 1 — Homepage foundation: in progress**

Completed on branch `feature/homepage-design`:
- React + Vite project foundation.
- Plain CSS styling.
- Responsive homepage structure.
- Sticky navigation and mobile menu.
- Emotion-wheel hero interaction.
- Intro, Express/Understand/Reflect, Learning Hub preview, Emotion AI preview, reflection reminder and footer.

Still needed in this phase:
- Run the app locally and verify the production build.
- Review the actual browser rendering at desktop and mobile sizes.
- Refine visual details after review.
- Confirm section anchors and interaction behavior.
- Add real page routing as page work begins.

## Phase 1 — Basic website and page foundation

Build:
- Shared application shell and navigation.
- Home page.
- Learn page structure.
- Emotion AI input interface.
- Responsive design foundation.

Exit criteria:
- Core page structure is navigable.
- Responsive layouts are reviewed.
- Shared components and design tokens are consistent.
- Loading, error and empty-state patterns are established.

## Phase 2 — Emotion AI integration

Build:
- Select and evaluate a pretrained Hugging Face model.
- Load model once in Flask.
- Create Flask prediction endpoint.
- Connect React input to the API.
- Return model-derived scores.
- Display primary and relevant secondary signals.
- Add result states and error handling.

Exit criteria:
- End-to-end text inference works.
- No hardcoded production emotion scores.
- Label mapping and score semantics are documented.
- Basic model/API tests pass.

## Phase 3 — Learning Hub

Build:
- Interactive emotion wheel.
- Six initial emotion explanations.
- How emotions form.
- Psychology of emotions topics.
- Type-to-emotion learning feature.
- Curated further-learning resources.
- Lightweight educational quiz.

Exit criteria:
- Content follows a consistent structure.
- Interactive features work on mobile and keyboard.
- Learning interactions do not claim to diagnose the user.

## Phase 4 — Authentication and database

Build:
- Signup, login and logout.
- Secure password hashing.
- User sessions.
- SQLite and SQLAlchemy models.
- Save reflection action.
- Reflection history.

Exit criteria:
- Authentication flows work.
- User data is protected.
- Cross-user reflection access tests fail safely.
- Session and secret configuration reviewed.

## Phase 5 — Regulation and reflection layer

Build:
- Emotion-specific general suggestions.
- Reflection prompts.
- Result interpretation.
- Responsible-AI messaging and disclaimers.
- Low-signal and ambiguous-result behavior.

Exit criteria:
- Suggestions are reviewed, cautious and non-clinical.
- Result language consistently communicates uncertainty.
- Users are not presented with model output as fact.

## Phase 6 — Admin

Build:
- Admin role and protected routes.
- Basic dashboard.
- User overview.
- Aggregate emotion analytics.
- Basic content management only if content is database-driven.

Exit criteria:
- Backend role checks are tested.
- Aggregate reporting works.
- Private user reflection text is not exposed unnecessarily.

## Phase 7 — Polish, security and deployment

Improve:
- Responsive design.
- Accessibility.
- Loading, error and empty states.
- Form validation.
- Performance.
- Security basics.
- README and screenshots.
- Deployment and environment configuration.

Exit criteria:
- Production build passes.
- Core user journeys tested.
- Secrets are not committed.
- Privacy, data retention and responsible-AI messaging reviewed.
- Deployment and rollback approach documented.

## Future roadmap (not V1 commitments)

Possible later work:
- V2: Validate product use and consider carefully placed ads, premium features and affiliate resources.
- V3: Consider a curated shop, own digital products and relevant partnerships.
- V4: Explore advanced personalized reflection, long-term patterns, expanded learning and a broader ecosystem.

Commercial recommendations must remain optional and must never exploit emotional vulnerability. Educational and regulation value must come before any commercial offer.

## Working practice

- Work on feature branches rather than committing unfinished work directly to `main`.
- Keep changes focused and reviewable.
- Update documentation when a confirmed decision changes.
- Add tests with behavior, especially for inference, authentication and data ownership.
- Never mark a feature complete merely because a placeholder or visual mockup exists.
- Keep the README's current-status section aligned with the actual repository.
