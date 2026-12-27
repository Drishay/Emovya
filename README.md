# Emovya

**Understand · Reflect · Grow**

Emovya is an AI-powered emotion-understanding web application. It is designed to help people learn about emotions, express what they are experiencing in their own words, explore possible emotional signals in that text, and find general ways to reflect or respond.

> **Important:** Emovya is an educational and reflective tool. It does not diagnose mental-health conditions and does not replace a psychologist, therapist, doctor or other professional. AI classifications are probabilistic and can be wrong.

## Product experience

Emovya is built around three connected actions:

1. **Understand** — learn about emotions and how they can relate to situations, thoughts, physical responses and behavior.
2. **Express** — write what is on your mind without needing to identify the emotion first.
3. **Reflect** — explore possible emotional signals, understand the model's interpretation and consider general reflection/regulation suggestions.

The intended journey is:

`Home → Learn → Express → AI analysis → Understand the result → Reflect → Optionally save`

## Current status

**Current stage: Initial frontend homepage implementation.**

Implemented on the `feature/homepage-design` branch:
- React + Vite application foundation.
- Plain CSS styling and responsive homepage layout.
- Sticky navigation with a mobile menu.
- Emotion-wheel hero visual with selectable six broad categories.
- Introductory product section.
- Express / Understand / Reflect overview.
- Learning Hub and Emotion AI previews.
- Reflection reminder and responsible-AI footer.

Not implemented yet:
- Full Learning Hub pages and educational content.
- Flask backend and REST API.
- Real emotion-model inference.
- Emotion AI result experience connected to the backend.
- Signup, login and logout.
- Database and saved reflection history.
- Admin dashboard and analytics.
- Production deployment.

The emotion-wheel interaction currently serves as a homepage preview; it is not yet the complete Learning Hub.

## Technology direction

| Layer | Technology | Status |
|---|---|---|
| Frontend | React + Vite | Selected; homepage scaffold implemented |
| Styling | Plain CSS | Selected |
| Backend | Python + Flask REST API | Planned |
| NLP | Hugging Face Transformers | Planned |
| Model runtime | PyTorch | Planned |
| Emotion model | GoEmotions-based classifier or suitable Hugging Face checkpoint | To evaluate/select |
| Database | SQLite + SQLAlchemy | Planned |
| Authentication | Flask-Login + Werkzeug password hashing | Planned |
| Version control | Git + GitHub | In use |
| Deployment | Provider not selected | To decide |

## Run the frontend locally

### Requirements
- Node.js (current LTS recommended)
- npm

### Setup

```bash
git clone https://github.com/Drishay/Emovya.git
cd Emovya
git checkout feature/homepage-design
npm install
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Repository structure

Current frontend files:

```text
Emovya/
├── Documents/
│   ├── Project Brief.docx
│   └── Development Documentation/
│       ├── 00-Documentation-Index.md
│       ├── 01-Product-Overview.md
│       ├── 02-Requirements-and-Features.md
│       ├── 03-UI-UX-and-Design-System.md
│       ├── 04-Technical-Architecture.md
│       ├── 05-AI-and-Responsible-Use.md
│       └── 06-Development-Roadmap.md
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

The backend structure is documented as a proposed future layout in [Technical Architecture](Documents/Development%20Documentation/04-Technical-Architecture.md); it has not been created yet.

## Project documentation

The original [Project Brief](Documents/Project%20Brief.docx) contains the full product concept and monetization vision.

The organized development references are in [Documents/Development Documentation](Documents/Development%20Documentation/00-Documentation-Index.md):

- [Documentation index](Documents/Development%20Documentation/00-Documentation-Index.md)
- [Product overview](Documents/Development%20Documentation/01-Product-Overview.md)
- [Requirements and feature specification](Documents/Development%20Documentation/02-Requirements-and-Features.md)
- [UI/UX and design system](Documents/Development%20Documentation/03-UI-UX-and-Design-System.md)
- [Technical architecture](Documents/Development%20Documentation/04-Technical-Architecture.md)
- [AI and responsible use](Documents/Development%20Documentation/05-AI-and-Responsible-Use.md)
- [Development roadmap](Documents/Development%20Documentation/06-Development-Roadmap.md)

## Development principles

- Keep the experience simple, useful and human.
- Build only the pages and features needed for the core experience.
- Keep the emotion classifier focused; do not turn it into a generic chatbot.
- Use model-generated scores; never hardcode production predictions.
- Use cautious language such as “possible emotional signal” and “your message suggests”.
- Treat multiple emotional signals as possible and avoid presenting model output as psychological fact.
- Protect accounts and saved reflections with server-side authentication and authorization.
- Keep future ideas out of V1 until the core product works.
- Keep documentation aligned with the actual implementation status.

## Roadmap overview

1. Homepage and basic website foundation.
2. Emotion model selection and Flask inference API.
3. Learning Hub and educational interactions.
4. Authentication, database and saved reflections.
5. Regulation/reflection content and responsible-AI polish.
6. Admin dashboard and aggregate analytics.
7. Testing, accessibility, security and deployment.

See the [Development Roadmap](Documents/Development%20Documentation/06-Development-Roadmap.md) for phase details and exit criteria.

## Contributing to this project

This is an actively evolving project. Before adding a feature:
1. Check the product requirements and roadmap.
2. Keep changes scoped and consistent with the design system.
3. Update documentation when a confirmed decision changes.
4. Add tests for meaningful behavior, especially model inference, authentication and data ownership.
5. Do not describe placeholder or mock functionality as complete.

Use feature branches for ongoing work and review changes before merging them into `main`.

## Privacy and responsible use

User-written reflections may contain sensitive personal information. Before public launch, Emovya must define clear data handling, retention and deletion behavior, restrict saved reflections to their owners, minimize sensitive logging, and review security and support messaging. These are requirements for future implementation, not claims that the current homepage already provides them.

---

**Emovya — a little more understanding, one moment at a time.**
