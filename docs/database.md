# Awgi: Database Design

## Overview
Awgi uses PostgreSQL with the `pgvector` extension. The database has 9 tables that store accounts, study materials, conversations and learning progress. Only the backend accesses it. Original files are kept in file storage, and the database stores their paths.

All `id` columns are `UUID PRIMARY KEY DEFAULT gen_random_uuid()`. All times are `TIMESTAMPTZ NOT NULL DEFAULT now()`. Columns are `NOT NULL` unless marked optional.

## ER diagram
```mermaid
erDiagram
    users ||--o{ subjects : has
    subjects ||--o{ files : contains
    files ||--o{ chunks : "split into"
    subjects ||--o{ concepts : has
    subjects ||--o{ sessions : has
    concepts |o--o{ sessions : "current in"
    sessions ||--o{ messages : contains
    messages ||--o| evaluations : "assessed by"
    concepts ||--o{ evaluations : "assessed in"
    concepts ||--o| concept_mastery : "tracked by"
```

## Tables

### users
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | Identifies the user |
| username | TEXT | unique | Display name |
| email | TEXT | unique, must contain @ | Used to log in, saved in lowercase |
| password_hash | TEXT | | Hashed password, never the real one |
| created_at | TIMESTAMPTZ | | When the account was created |

### subjects
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | |
| user_id | UUID | FK users | Owner |
| title | TEXT | unique per user | Course or book name |
| created_at | TIMESTAMPTZ | | |

### files
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | |
| subject_id | UUID | FK subjects | |
| name | TEXT | | Original file name |
| path | TEXT | | Location in file storage |
| status | TEXT | `processing`, `ready` or `failed` | Default `processing` |
| created_at | TIMESTAMPTZ | | |

### chunks
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | |
| file_id | UUID | FK files | |
| chunk_index | INTEGER | unique per file | Order within the file |
| page_number | INTEGER | optional | Page where the chunk starts |
| content | TEXT | | The text |
| embedding | VECTOR(768) | | Used for semantic search |

### concepts
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | |
| subject_id | UUID | FK subjects | |
| name | TEXT | unique per subject | Example: Promises |
| description | TEXT | | Used to search for related chunks |
| position | INTEGER | | Suggested teaching order |

### sessions
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | |
| subject_id | UUID | FK subjects | |
| type | TEXT | `explain` or `dialog` | |
| status | TEXT | `active` or `completed` | Default `active` |
| current_concept_id | UUID | FK concepts, optional | Where a dialog stopped |
| hint_level | INTEGER | default 0 | Hints given for the current question |
| report | TEXT | optional | Final dialog report |
| created_at | TIMESTAMPTZ | | |

### messages
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | |
| session_id | UUID | FK sessions | |
| role | TEXT | `user` or `assistant` | Who sent it |
| content | TEXT | | |
| created_at | TIMESTAMPTZ | | Gives the message order |

### evaluations
| Column | Type | Rules | Description |
|---|---|---|---|
| id | UUID | PK | |
| message_id | UUID | FK messages, unique | The answer assessed |
| concept_id | UUID | FK concepts | |
| understood | BOOLEAN | | Decides: follow up or move on |
| feedback | TEXT | | Correction or explanation |
| hints_used | INTEGER | default 0 | |
| created_at | TIMESTAMPTZ | | |

Version 1 has no numeric score, correctness or completeness ratings.

### concept_mastery
| Column | Type | Rules | Description |
|---|---|---|---|
| concept_id | UUID | PK, FK concepts | One row per concept |
| level | TEXT | `needs_work` or `good` | Current understanding |
| updated_at | TIMESTAMPTZ | | |

A concept with no row has not been assessed yet. The user is known through the concept's subject.

## Rules
- Deleting a parent deletes its children (`ON DELETE CASCADE`).
- Deleting a concept sets `sessions.current_concept_id` to empty (`ON DELETE SET NULL`).
- Only `user` messages in dialog sessions are evaluated.
- The backend checks that a user owns the data, and that a session and its concepts belong to the same subject.
- After an evaluation, the backend updates `concept_mastery`: `good` if understood without hints, otherwise `needs_work`.

## Design decisions
| Decision | Reason |
|---|---|
| PostgreSQL with pgvector | Relational data and semantic search in one database |
| Separate sessions and messages | A session has many messages |
| Separate messages and evaluations | Keeps what was said apart from its assessment |
| Store file paths | Large files stay out of the database |
| Keep evaluations and mastery | Evaluations are history; mastery is the current summary |
