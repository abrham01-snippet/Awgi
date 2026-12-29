# P-AI: Requirements

## Purpose
P-AI (Personal AI) is a study assistant that helps university students understand and remember the topics they have covered, using their own files.

## Users
University students (version 1).

## Functional requirements (v1)
1. A user can create an account, log in and log out.
2. A user can create subjects and upload text-based PDF files to them.
3. A file is uploaded once and used by both Explain and Dialog modes.
4. A user can see whether a file is processing, ready or failed.
5. **Explain mode:** the user asks questions and gets explanations based on the subject's files, with page numbers.
6. **Dialog mode:** a separate tab where P-AI starts the conversation, asks questions, checks and corrects answers, and gives hints.
7. A user can leave a dialog and resume it later.
8. A dialog ends with a report of strong and weak areas.
9. P-AI saves progress per concept across sessions.
10. The user is told when a request fails or the Gemini limit is reached.

## Non-functional requirements
- **Performance:** pages load within 3 seconds; replies normally start within 10 seconds. Large files are processed in the background.
- **Security:** passwords are hashed, users access only their own data, and the Gemini API key stays on the server.
- **Reliability:** user answers are saved before Gemini is called.
- **Maintainability:** all Gemini calls go through one module.
- **Privacy:** relevant file text is sent to Gemini. On the free tier, Google may use it to improve its products, so users should not upload sensitive material.

## Constraints
React, Node.js, Express, PostgreSQL with pgvector, and the Gemini API free tier (limited requests).

## Out of scope for v1
Voice dialog, scanned PDFs (OCR), mobile app.
