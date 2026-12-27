# Emovya — AI and Responsible Use

## 1. Purpose of the AI

The Emotion AI feature identifies possible emotional signals expressed in user-provided text. It is a focused emotion-classification feature, not a general-purpose chatbot and not a system that can read a person's mind.

## 2. Expected processing flow

1. User writes text and submits it.
2. React sends the text to the Flask API.
3. Flask validates the request.
4. The loaded transformer classifier processes the text.
5. The model returns scores for its supported labels.
6. Backend processing maps and sorts the labels.
7. The API returns a primary possible signal and a limited set of other relevant signals.
8. The frontend presents the results with cautious wording.
9. A separate content layer supplies an explanation and general reflection suggestions.
10. If the user chooses to save, the analysis is stored under their account.

## 3. Model direction

The project brief proposes a pretrained transformer model from Hugging Face, using PyTorch and a GoEmotions-based emotion classifier or another suitable Hugging Face checkpoint.

The exact checkpoint is not yet selected. Before adoption, document:
- Model name and exact version/revision.
- Source and license.
- Training dataset and label taxonomy.
- Expected input format and maximum sequence length.
- Output activation and score interpretation.
- Known limitations and evaluation evidence.
- Runtime requirements and hosting implications.

The model should be loaded once and reused. It should not be retrained on every user request.

## 4. Result semantics

The result should distinguish:
- **Primary possible emotional signal:** the highest-ranked supported label after the defined processing.
- **Other relevant signals:** a small number of additional labels that may also be relevant.
- **Model score:** the model output associated with a label.

Do not automatically call a raw model score a person's confidence, emotional intensity or probability of truly experiencing that emotion. If the UI displays a percentage, explain what it represents and verify whether calibration supports probability language.

The model may return labels that are too granular or ambiguous for direct display. Maintain an explicit label mapping and content review process rather than silently renaming labels.

## 5. User-facing language

Preferred:
- “Your message suggests…”
- “A possible emotional signal is…”
- “This may be associated with…”
- “The model detected language related to…”
- “More than one emotional signal may be present.”

Avoid:
- “You are…”
- “Your true emotion is…”
- “We know how you feel.”
- Diagnostic labels or claims.
- Claims that the AI can read minds or determine a person's mental state with certainty.

Make it easy for users to disagree with or disregard the result.

## 6. Limitations to communicate

- Emotion classification is probabilistic.
- The model can be wrong.
- Text may not fully represent a person's emotional state.
- Multiple emotions can coexist.
- Meaning depends on context, culture, language, writing style and individual differences.
- Sarcasm, figurative language, short text and ambiguous statements can be difficult to classify.
- A model score is not a clinical measurement.
- A result is an invitation to reflect, not a definitive label.

## 7. Explanations and suggestions

For the initial version, use structured, reviewed emotion-specific explanations and general suggestions rather than adding a second complex generative AI system.

Suggestions should be:
- General and low-risk.
- Presented as options, not instructions.
- Relevant to the possible signal and context.
- Clear that they are not medical treatment.
- Free of promises to cure, treat or eliminate a condition.

Examples from the product brief:
- Anger: pause, create distance, identify the trigger, communicate after calming.
- Anxiety: slow breathing, separate known from unknown, focus on controllable actions.
- Sadness: acknowledge the feeling, connect with someone trusted, engage in a supportive activity.

Do not force a suggestion when the model output is weak or ambiguous; a neutral reflection prompt may be more appropriate.

## 8. Safety boundaries

Emovya is not:
- A mental-health diagnosis system.
- A therapy or medical-care replacement.
- A crisis service.
- A substitute for a psychologist, therapist, doctor or other professional.

The product should display appropriate support messaging where relevant and have a separately reviewed policy for crisis-related content before launch. Do not imply that emotion classification itself can reliably detect emergencies.

## 9. Privacy and data handling

User-written emotional text can be sensitive. Before launch:
- Explain what is processed and what is stored.
- Make saving optional and clear.
- Restrict saved reflections to their owner.
- Minimize retention of unnecessary text in logs.
- Avoid using personal reflections for model training without a separate, informed and appropriate consent process.
- Define deletion and retention behavior.
- Protect transport and session data.
- Limit admin access and avoid exposing raw reflection text in aggregate analytics.

These are product requirements to implement and verify, not claims that the current prototype already satisfies them.

## 10. Evaluation before release

Build an evaluation set that represents realistic, diverse text. Review:
- Per-label precision, recall and F1 where appropriate.
- Confusion between similar emotions.
- Multi-label behavior.
- Short and ambiguous inputs.
- Negation, sarcasm and context.
- Language coverage.
- Failure and low-signal cases.
- Human review of displayed explanations and suggestions.

Do not select the model solely because its demo looks convincing. Document evaluation limitations and avoid claiming clinical validity.

## 11. Responsible-AI release checklist

- [ ] Model checkpoint, version, license and label set documented.
- [ ] Output score semantics documented.
- [ ] No hardcoded production scores.
- [ ] Cautious, non-diagnostic wording throughout.
- [ ] Users can disagree with or ignore results.
- [ ] Multiple signals can be shown without implying certainty.
- [ ] Explanations and suggestions reviewed.
- [ ] Privacy, retention and deletion behavior defined.
- [ ] Reflection ownership and admin access tested.
- [ ] Evaluation and limitations documented.
- [ ] Crisis/support handling reviewed before public release.
