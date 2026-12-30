# Awgi: API Endpoints

## General rules
- Requests and responses use JSON, except file upload (`multipart/form-data`).
- All routes except register and login require authentication.
- A user can access only their own data.
- Errors look like `{ "error": "message" }`.
- Status codes: 400 invalid input, 401 not logged in, 404 not found or not yours, 409 conflict, 429 Gemini limit reached, 502 Gemini failed.

## Authentication
| Method | Endpoint | Purpose | Body |
|---|---|---|---|
| POST | `/auth/register` | Create an account | `username`, `email`, `password` |
| POST | `/auth/login` | Log in | `email`, `password` |
| POST | `/auth/logout` | Log out | |
| GET | `/auth/me` | Get the logged-in user | |

## Subjects
| Method | Endpoint | Purpose | Body |
|---|---|---|---|
| GET | `/subjects` | List subjects | |
| POST | `/subjects` | Create a subject | `title` |
| DELETE | `/subjects/:subjectId` | Delete a subject and its data | |

## Files
| Method | Endpoint | Purpose | Body |
|---|---|---|---|
| POST | `/subjects/:subjectId/files` | Upload a PDF | `file` |
| GET | `/subjects/:subjectId/files` | List files and their status | |
| DELETE | `/files/:fileId` | Delete a file | |

Upload replies immediately with status `processing`. The frontend checks the list every few seconds until it is `ready` or `failed`.

## Sessions
| Method | Endpoint | Purpose | Body |
|---|---|---|---|
| POST | `/sessions` | Start a session | `subjectId`, `type` (`explain` or `dialog`) |
| GET | `/sessions?subjectId=&type=&status=` | List sessions (filters optional) | |
| GET | `/sessions/:sessionId` | Get one session and its report | |
| POST | `/sessions/:sessionId/end` | End a session; a dialog gets a report | |

A new dialog session also returns Awgi's welcome message and first question.

## Messages
| Method | Endpoint | Purpose | Body |
|---|---|---|---|
| GET | `/sessions/:sessionId/messages` | List messages | |
| POST | `/sessions/:sessionId/messages` | Send a message and get the reply | `content` |
| POST | `/sessions/:sessionId/hint` | "I'm stuck" (dialog only) | |
| POST | `/sessions/:sessionId/retry` | Retry a failed reply without saving the message again | |

Sending a message saves it, evaluates it (dialog only), updates mastery, then generates and saves the reply.

## Progress and evaluations
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/progress` | Overall learning progress |
| GET | `/subjects/:subjectId/progress` | Progress for one subject |
| GET | `/sessions/:sessionId/evaluations` | Evaluations from one session |

## Example responses
Use these shapes for the frontend's fake data.

`GET /subjects`
```json
[{ "id": "s1", "title": "Node.js", "createdAt": "2026-12-30T09:00:00Z" }]
```

`GET /subjects/:subjectId/files`
```json
[{ "id": "f1", "name": "chapter1.pdf", "status": "ready" }]
```

`POST /sessions/:sessionId/messages`
```json
{
  "userMessage": { "id": "m1", "role": "user", "content": "It waits for the result." },
  "reply": { "id": "m2", "role": "assistant", "content": "Close. What keeps running meanwhile?" },
  "sessionStatus": "active"
}
```

`GET /subjects/:subjectId/progress`
```json
[{ "conceptId": "c1", "name": "Promises", "level": "needs_work" }]
```
