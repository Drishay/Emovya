# Emovya — Requirements and Feature Specification

This document translates the project brief into feature-level requirements. It describes intended V1 behavior; it does not claim that every feature is already implemented.

## 1. User roles

### Visitor
Can access the public home page and public learning content, and use the Emotion AI according to the final access policy.

### Registered user
Can use authenticated features and view or manage only their own saved reflections.

### Administrator
Can access a separate protected admin area for basic user and aggregate analytics.

Role enforcement must happen on the backend, not only by hiding frontend links.

## 2. Home page

**Purpose:** Introduce Emovya and route visitors into learning or text-based reflection.

Required content:
- Clear hero headline and supporting explanation.
- Primary CTA: Try the Emotion AI.
- Secondary CTA: Explore Emotions.
- Three-step explanation: Express, Understand, Reflect.
- Learning Hub preview.
- Emotion AI preview.
- Responsible AI disclaimer.

Acceptance criteria:
- A first-time visitor can understand the product without scrolling through a long explanation.
- Main actions navigate to the relevant experience.
- Disclaimer is visible and understandable.
- Layout works on mobile and desktop.

## 3. Emotion Learning Hub

### 3.1 Emotion wheel
Initial broad categories:
- Joy
- Sadness
- Anger
- Fear
- Disgust
- Surprise

Selecting a category should reveal structured educational information:
- What the emotion is.
- Common situations that may trigger it.
- How it may feel.
- Related emotions.
- Possible associated thoughts.
- Possible physical or behavioral responses.
- General regulation approaches.

The wheel should remain visually interactive but technically simple. More nuanced emotions can be added later.

### 3.2 Emotion explanation template
Use a consistent structure for each emotion:
1. Emotion name.
2. What is it?
3. What can trigger it?
4. How might it feel?
5. What thoughts can accompany it?
6. How can it influence behavior?
7. Related emotions.
8. General ways to respond or regulate.

Start with a manageable content set.

### 3.3 How emotions are formed
Explain the relationship:

**Situation / Event → Interpretation → Emotional Response → Physical Response → Behavior**

Use examples to show that interpretations can influence emotional responses; avoid presenting the sequence as a universal, rigid rule.

### 3.4 Psychology topics
Concise educational topics:
- What are emotions?
- Emotion vs feeling.
- Why emotions happen.
- Thoughts and emotions.
- Emotions and behavior.
- Emotional awareness.
- Emotional regulation.
- Why emotions can feel intense.
- How context can influence emotional experiences.

This is an introduction, not a full psychology course.

### 3.5 Type-to-emotion learning interaction
A user enters a sentence and sees possible emotional signals. It may use the same underlying classification model as Emotion AI, but its purpose is educational. Clearly label outputs as possible signals.

### 3.6 Further learning
Curate resources about emotion psychology, regulation, emotional intelligence, human behavior, NLP and emotion classification. Prioritize credible educational institutions, established psychology organizations, research papers, books and high-quality educational material. Resource selection and citations should be reviewed before publication.

### 3.7 Lightweight quiz
Question types may include identifying an emotion in a described situation, matching a situation with a likely response, distinguishing similar emotions, understanding the event-thought-emotion-body-behavior relationship and identifying general regulation strategies.

Expected interaction:
**Question → Multiple-choice answers → Feedback and explanation → Next question → Final score → Learning feedback**

The quiz tests knowledge, not personality, emotional state or mental-health status. Keep it lightweight.

## 4. Emotion AI

### 4.1 Input
Provide a clear prompt, a text area and an Analyze action. Tell users they do not need to explain perfectly. Define and enforce reasonable input length limits in the API.

### 4.2 Processing
Expected flow:

**React client → Flask API → Emotion classification model → Probabilities → Result processing → React result UI**

The model should be loaded once when the backend starts and reused for predictions. Do not reload or retrain it for every request.

### 4.3 Result
Return and display:
- Primary possible emotional signal.
- Model score/probability for that label.
- A small number of other relevant signals.
- Short plain-language explanation.
- General reflection/regulation suggestions.

Scores must come from actual model inference, never hardcoded demo values. The interface must explain that model scores are not calibrated measures of emotional truth unless calibration is separately evaluated.

### 4.4 Language
Prefer:
- “Your message suggests…”
- “A possible emotional signal is…”
- “This may be associated with…”

Avoid:
- “You are definitely…”
- “Your actual emotion is…”
- Any diagnostic or certainty claim.

## 5. Regulation and reflection suggestions

Suggestions should be general, low-risk and relevant to the result. Examples from the brief:
- Anger: pause before responding, create distance, identify the trigger, communicate after calming down.
- Anxiety: slow breathing, separate what is known from unknown, focus on immediate controllable actions.
- Sadness: acknowledge the feeling, connect with someone trusted, engage in a supportive activity.

These are general wellness suggestions, not treatment. Avoid implying that one strategy works for everyone.

## 6. Authentication

Signup fields:
- Name.
- Email.
- Password.
- Confirm password.

Login fields:
- Email.
- Password.

Requirements:
- Hash passwords securely using established framework utilities.
- Never store plaintext passwords.
- Validate inputs on the server.
- Use secure session configuration appropriate to deployment.
- Protect authenticated routes.
- A user must only access their own reflection records.

## 7. My Reflections

A saved reflection should include:
- Creation date/time.
- Original input text.
- Primary emotional signal.
- Confidence/score.
- Stored emotion results needed to render the analysis again.

Users should be able to view their own history and open a saved analysis. The feature remains a simple analysis history, not a complete journaling suite.

## 8. Database

Initial relational database direction: SQLite with SQLAlchemy.

Proposed entities:
- **User:** id, name, email, password_hash, created_at, role.
- **Reflection:** id, user_id, input_text, primary_emotion, confidence, emotion_results, created_at.
- **Learning Content:** optional; only add a database model if dynamic content management is actually required. Static content is acceptable for V1.

Add database constraints and indexes where appropriate, including unique email and a foreign key from Reflection to User.

## 9. Admin

Basic dashboard metrics:
- Total users.
- Total analyses.
- Most detected emotions.
- Recent activity.
- Basic user overview.
- Aggregate emotion distribution.

Admin endpoints must be role-protected and aggregate views should avoid exposing users' private reflection text unnecessarily. Content management can be deferred while content remains static.

## 10. Quality requirements

- Responsive layout.
- Accessible color contrast and keyboard navigation.
- Clear loading, error, validation and empty states.
- Consistent typography, spacing and components.
- Backend input validation and safe error responses.
- Authentication and authorization checks.
- No hardcoded production emotion scores.
- No diagnostic language.
- Clear distinction between implemented, mocked and planned functionality.

## 11. V1 acceptance checklist

- [ ] Visitor understands Emovya from the homepage.
- [ ] Main homepage links navigate correctly.
- [ ] Learning Hub covers the six initial categories.
- [ ] Emotion explanations use a consistent structure.
- [ ] How-emotions-form content is available.
- [ ] Type-to-emotion learning interaction works.
- [ ] Lightweight quiz provides explanatory feedback.
- [ ] Emotion AI calls a real model through Flask.
- [ ] Model scores are generated by inference.
- [ ] Result shows primary and relevant secondary signals.
- [ ] Result uses cautious, non-diagnostic language.
- [ ] General suggestions are available.
- [ ] Signup/login/logout work securely.
- [ ] Users can save and revisit their own reflections.
- [ ] Admin routes enforce role-based access.
- [ ] Basic aggregate analytics work.
- [ ] Responsive, accessible and error states are reviewed.
