# P-AI: Dialog Workflow

## Flow
```mermaid
flowchart TD
    A[Open Dialog tab and pick a subject] --> B{Unfinished session?}
    B -- Yes --> C[Resume it]
    B -- No --> D[Show welcome and topics to cover]
    D --> E[Ask a question]
    C --> E
    E --> F{User action}
    F -- I'm stuck --> G[Give the next hint] --> F
    F -- Answer --> H[Save answer, then evaluate]
    F -- End --> K[Final report]
    H --> I{Understood?}
    I -- No --> J[Correct and ask a follow-up] --> F
    I -- Yes --> L{More concepts?}
    L -- Yes --> E
    L -- No --> K
```

## Rules
- The backend chooses the next concept. Gemini writes the questions and evaluates answers.
- Start with concepts the user was weak on before.
- Hints go from small, to bigger, to a full explanation.
- After 2 follow-ups, explain the concept, mark it weak and move on.
- Leaving halfway keeps the session open for later.
- The report uses only the concepts actually discussed and lists the rest as not covered.

## One turn
The backend sends the concept, relevant file chunks, recent messages and the answer. Gemini returns:

```json
{
  "score": 2,
  "understood": false,
  "feedback": "You are right that await pauses the function, but the server keeps running.",
  "next_question": "What can the server do while it waits?"
}
```
Score: 0 (no understanding) to 4 (can explain and apply it).

If the concept is finished, the backend uses `feedback` and asks Gemini for the next concept's question in the same request.

## Errors
If Gemini fails or the limit is reached, the answer stays saved, the user sees a message, and they can retry.
