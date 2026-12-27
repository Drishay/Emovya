# Emovya — UI/UX and Design System

## 1. Design status

The following direction has been agreed for the first implementation.

| Decision | Status | Direction |
|---|---|---|
| Visual character | Confirmed | Calm & Organic + Editorial & Premium |
| Template approach | Confirmed | Custom React/CSS design; references are inspiration, not a template clone |
| Frontend | Confirmed | React + Vite |
| Styling | Confirmed | Plain CSS |
| Hero visual | Confirmed | Emotion-wheel illustration |
| Navigation | Confirmed | Sticky header |
| Theme | Confirmed | Light theme for V1 |
| Heading typeface | Selected | DM Serif Display |
| Body typeface | Selected | DM Sans |

## 2. Design principles

- Calm, welcoming, reflective and human.
- Generous whitespace and clear visual hierarchy.
- Editorial typography paired with simple interface text.
- Soft, nature-inspired colors.
- Clear, restrained cards and borders.
- Subtle motion only where it supports understanding.
- Responsive layouts and accessible contrast.
- Avoid neon/futuristic AI styling, dense dashboards and unnecessary decoration.

## 3. Color palette

These are the agreed starting design tokens. They can be tuned during browser review while preserving the overall direction.

| Token | Hex | Use |
|---|---|---|
| Warm ivory | `#F7F5EF` | Main page background |
| Soft sage | `#E9EEE5` | Calm section backgrounds |
| Sage green | `#82977B` | Primary accent and actions |
| Muted peach | `#DDAE9C` | Warm secondary accent |
| Charcoal | `#343A34` | Main text |
| Grey-green | `#777E73` | Supporting text |
| Warm white | `#FFFDF9` | Cards and raised surfaces |

Current CSS uses a closely related palette; treat the tokens above as the visual reference, not a requirement that every CSS value already matches exactly.

## 4. Typography

- **DM Serif Display:** expressive headlines, editorial section titles and selected emphasis.
- **DM Sans:** navigation, body copy, labels, controls and supporting information.

Use large display type sparingly. Body text should remain comfortable to read, with line length and line height prioritized over compactness.

## 5. Navigation

Public navigation should remain small:
- Home
- Learn
- Emotion AI
- Reflections

The header is sticky. On small screens, use a compact menu. Authenticated navigation may later expose Profile and Logout. Admin access should be separate and shown only to authorized administrators.

## 6. Homepage information architecture

The first homepage implementation follows this order:

1. **Sticky header:** Emovya wordmark, core navigation and primary CTA.
2. **Hero:** “Understand what you're feeling.”, short explanation, Emotion AI and learning CTAs, interactive six-category emotion-wheel visual.
3. **Intro strip:** short emotional-awareness statement.
4. **How it works:** Express, Understand, Reflect.
5. **Learning Hub preview:** introduces the educational experience.
6. **Emotion AI preview:** introduces text-based reflection.
7. **Reflection reminder:** emotions are experiences, not identity labels.
8. **Footer:** navigation and responsible-AI disclaimer.

The homepage should stay relatively short and direct visitors to the actual product experiences.

## 7. Emotion-wheel interaction

Initial categories and visual colors:
- Joy — warm yellow.
- Surprise — muted peach.
- Fear — soft sage.
- Sadness — muted blue.
- Disgust — muted olive.
- Anger — muted terracotta.

Selecting a node should visibly indicate selection and provide a short contextual cue. The full educational explanation belongs in the Learning Hub, not crowded into the homepage wheel.

The current homepage includes an interactive visual selector. It is a preview component, not yet the complete Learning Hub wheel.

## 8. Component and interaction guidance

Use consistent patterns for:
- Primary and secondary buttons.
- Eyebrow labels.
- Section headings.
- Cards.
- Input and textarea fields.
- Result/probability display.
- Disclaimers and helper text.
- Loading, error and empty states.

Every interactive control should have a clear purpose, visible focus state, keyboard support and appropriate accessible name. Do not use color alone to communicate emotion or status.

## 9. Responsive behavior

At minimum review:
- Wide desktop.
- Laptop.
- Tablet.
- Narrow mobile.

On mobile:
- Collapse the navigation.
- Stack two-column sections.
- Keep emotion labels and controls readable.
- Avoid horizontal overflow.
- Ensure tap targets are comfortable.
- Preserve visual hierarchy without shrinking text excessively.

## 10. Motion and accessibility

- Respect `prefers-reduced-motion`.
- Avoid unnecessary animations or movement that distracts from reflection.
- Maintain readable contrast.
- Use semantic headings, landmarks, labels and buttons.
- Provide visible keyboard focus.
- Use descriptive alt text for meaningful images; decorative shapes should not add screen-reader noise.

## 11. Current homepage implementation notes

Implemented on `feature/homepage-design`:
- Sticky navigation with mobile menu.
- Light theme and selected typography.
- Hero emotion-wheel visual with selectable categories.
- Intro, three-step explanation, Learning Hub preview, Emotion AI preview, reflection reminder and footer.

Not yet implemented:
- Real route/page transitions.
- Full Learn page and emotion content.
- Real Emotion AI form and analysis.
- Authentication-aware navigation.
- Profile, saved reflections and admin views.

## 12. Design review checklist

- [ ] Review desktop and mobile in a real browser.
- [ ] Confirm palette and typography consistency.
- [ ] Check spacing and section rhythm.
- [ ] Check emotion wheel labels and tap behavior on mobile.
- [ ] Test sticky header and mobile menu.
- [ ] Test keyboard navigation and focus.
- [ ] Verify contrast and reduced-motion behavior.
- [ ] Replace preview-only interactions with real destinations as pages are built.
