# Emovya — Development Documentation

This folder contains the working product and engineering reference for Emovya. The original **Project Brief.docx** remains the source for the full initial product concept and monetization vision. These documents organize that brief into practical references for ongoing design and development.

- [Frontend implementation and UI revision notes](07-Frontend-Implementation.md) — current frontend pages, interactive behavior, demo limitations, verification checklist and latest design changes.

## Document map

| Document | Purpose |
|---|---|
| [Product Overview](./01-Product-Overview.md) | Product purpose, audience, principles, core experience and scope |
| [Requirements and Feature Specification](./02-Requirements-and-Features.md) | V1 features, user journeys, functional requirements and acceptance criteria |
| [UI/UX and Design System](./03-UI-UX-and-Design-System.md) | Confirmed visual direction, homepage structure, design tokens and interaction guidance |
| [Technical Architecture](./04-Technical-Architecture.md) | Selected stack, frontend/backend boundaries, proposed structure and API direction |
| [AI and Responsible Use](./05-AI-and-Responsible-Use.md) | Emotion classification flow, result language, limitations, privacy and safety principles |
| [Development Roadmap](./06-Development-Roadmap.md) | Phases, dependencies and definition of done |

## How to use these documents

- Treat the original project brief as the product-origin reference.
- Treat these documents as the current organized implementation reference.
- A decision explicitly marked **Confirmed** has been agreed.
- A decision marked **Proposed** or **To decide** is not final.
- Update the relevant document when a product or architecture decision changes.
- Keep implementation status honest: a described feature is not complete until it is implemented and verified.

## Current project status

**Stage:** Initial frontend homepage implementation.

**Confirmed:** React + Vite, plain CSS, Python + Flask backend direction, calm organic/editorial visual direction, custom design (not a cloned template), interactive emotion-wheel hero, sticky navigation, light theme.

**Implemented on branch:** `feature/homepage-design` — initial React homepage and responsive styling.

**Not yet implemented:** Flask API, emotion model inference, Learning Hub pages/content, authentication, database, saved reflections, admin dashboard and deployment.

Last organized: 27 December 2026.
