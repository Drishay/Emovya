# Emovya — Technical Architecture

## 1. Architecture status

The stack below records the current direction. Deployment provider, final model checkpoint, API details and production database strategy remain to be selected or validated.

| Layer | Direction | Status |
|---|---|---|
| Frontend | React + Vite | Confirmed; initial homepage exists |
| Styling | Plain CSS | Confirmed |
| Backend | Python + Flask REST API | Confirmed direction; not implemented yet |
| NLP/model runtime | Hugging Face Transformers + PyTorch | Planned |
| Model family/dataset direction | GoEmotions-based classifier or suitable Hugging Face model | Planned; checkpoint to evaluate |
| Database | SQLite + SQLAlchemy | Planned for initial development |
| Authentication | Flask-Login + Werkzeug password hashing | Planned |
| Version control | Git + GitHub | In use |
| Deployment | To be decided | Open |

## 2. High-level architecture

```text
Browser
  |
  v
React + Vite frontend
  |
  | HTTP / JSON
  v
Flask REST API
  |              |                 |
  v              v                 v
Emotion model   Authentication    SQLAlchemy
Transformers    Flask-Login       |
PyTorch         Werkzeug          v
  |                            SQLite
  v
Emotion scores
  |
  v
Result processing
  |
  v
React result experience
```

The React client owns presentation and interaction. Flask owns validation, inference orchestration, authentication, authorization, persistence and server-side business rules.

## 3. Suggested repository structure

The current repository already contains `src/` for the React app and `Documents/` for project references. As the backend is added, a practical structure could become:

```text
Emovya/
├── Documents/
│   ├── Project Brief.docx
│   └── Development Documentation/
├── src/
│   ├── components/
│   ├── pages/
│   ├── features/
│   ├── services/
│   ├── hooks/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── extensions.py
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── schemas/
│   ├── tests/
│   ├── requirements.txt
│   └── run.py
├── .env.example
├── .gitignore
├── package.json
├── index.html
└── README.md
```

This is a proposed target structure, not the current repository tree. Keep the frontend and backend clearly separated. Avoid creating folders before there is a real need for them.

## 4. Frontend responsibilities

- Render public pages and authenticated experiences.
- Manage form state and client-side validation for usability.
- Call Flask endpoints through a small API/service layer.
- Display loading, success, validation and error states.
- Never treat client-side route hiding as authorization.
- Do not store secrets or model credentials in frontend code.

## 5. Backend responsibilities

- Expose versionable JSON endpoints.
- Validate and limit user input.
- Load the emotion model once per backend process.
- Run inference and post-process the output.
- Return a stable response schema.
- Authenticate users and authorize access to their own records.
- Persist reflections through SQLAlchemy.
- Enforce admin permissions server-side.
- Log operational errors without unnecessarily logging sensitive user text.

## 6. API direction (proposed)

Exact paths and schemas should be finalized when implementing the Flask API. A starting contract:

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/api/health` | Health check | Public |
| POST | `/api/v1/emotions/analyze` | Analyze submitted text | Access policy to decide |
| POST | `/api/v1/auth/signup` | Create account | Public |
| POST | `/api/v1/auth/login` | Start session | Public |
| POST | `/api/v1/auth/logout` | End session | Authenticated |
| GET | `/api/v1/reflections` | List current user's reflections | Authenticated |
| POST | `/api/v1/reflections` | Save an analysis | Authenticated |
| GET | `/api/v1/reflections/:id` | Get one owned reflection | Authenticated |
| DELETE | `/api/v1/reflections/:id` | Delete one owned reflection | Authenticated |
| GET | `/api/v1/admin/overview` | Admin aggregate metrics | Admin |

The authentication strategy (cookie session vs token), CORS policy, CSRF handling and public analysis rate limits must be decided before production.

## 7. Model inference lifecycle

1. Select and document a suitable pretrained emotion-classification checkpoint.
2. Review its label set, license, intended use, dataset, limitations and inference requirements.
3. Load tokenizer and model once during backend initialization or controlled lazy initialization.
4. Set inference mode and use appropriate device selection.
5. Validate and normalize input.
6. Run inference without gradient tracking.
7. Apply the model's correct activation and label mapping.
8. Return top relevant labels and raw model scores with clear semantics.
9. Keep explanations and general suggestions in a separate, reviewable content layer.
10. Add tests for output shape, label mapping, empty input and model errors.

Do not assume that model probabilities are calibrated confidence or that a dataset label is a complete description of a person's emotional state.

## 8. Data model direction

### User
- id
- name
- email (unique)
- password_hash
- created_at
- role

### Reflection
- id
- user_id (foreign key)
- input_text
- primary_emotion
- confidence/score
- emotion_results (structured JSON or normalized related records; decide during implementation)
- created_at

Keep user ownership checks in every reflection read, update or delete query.

## 9. Configuration and secrets

- Use environment variables for secret keys, database URLs and deployment configuration.
- Provide `.env.example` with placeholder names only.
- Never commit real credentials, private tokens or production secrets.
- Use separate development and production settings.
- Configure secure cookies, HTTPS and allowed origins for deployment.

## 10. Testing strategy

Frontend:
- Component and interaction tests for navigation, forms and result rendering.
- Responsive and accessibility checks.
- API error/loading/empty state tests.

Backend:
- Unit tests for validation, label mapping and result processing.
- API tests for success and failure cases.
- Authentication and authorization tests.
- Ownership tests proving one user cannot access another user's reflections.
- Admin permission tests.
- Model integration smoke test.

End-to-end:
- Visitor path from home to learning and analysis.
- Sign up, login, analyze, save and revisit reflection.
- Unauthorized and forbidden access cases.

## 11. Deployment decisions still open

- Frontend hosting.
- Flask hosting and process model.
- Model artifact storage and cold-start strategy.
- Production database.
- Domain and HTTPS.
- CORS and cookie/session configuration.
- Logging, monitoring, backups and retention.
- Rate limits and abuse controls.
