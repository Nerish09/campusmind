# CampusMind Architecture

CampusMind has three parts: a Next.js website, a FastAPI API, and a PostgreSQL database.

```text
Browser
   |
   v
Next.js website
   |
   |  JSON over HTTP
   v
FastAPI API
   |
   |  SQLAlchemy
   v
PostgreSQL
```

## Website

Built with Next.js and TypeScript in `apps/web`.

The dashboard, courses, assignments, study, and assistant pages load their data from the API in the browser. All API calls live in `lib/api.ts`.

## API

Built with FastAPI in `apps/api`.

| Route | What it does |
| --- | --- |
| `/courses` | Create, read, update, and delete courses |
| `/assignments` | Create, read, update, and delete assignments |
| `/study-sessions` | Create, read, update, and delete study sessions |
| `/assistant` | Answer a question using saved data |
| `/health` | Check that the API is running |

The API validates input before saving. For example, it rejects duplicate course codes and unknown priorities.

## Database

| Table | Stores |
| --- | --- |
| `courses` | Code, name, instructor, and progress |
| `assignments` | Title, due date, priority, and status |
| `study_sessions` | Topic, duration, and status |

Each assignment and study session belongs to one course. Deleting a course also deletes its assignments and study sessions.

The API creates any missing tables when it starts.

## Assistant

The assistant follows fixed rules. It looks for keywords in the question, then checks saved courses, assignments, and study sessions.

When asked what to study, it checks in this order:

1. A study session already in progress
2. A high priority assignment that is not complete
3. A planned study session
4. The course with the lowest progress

## Testing

Pytest covers the API. GitHub Actions starts PostgreSQL, loads the demo data, runs the tests, and builds the website on every pull request and every push to `main`.

## Current limits

* There are no user accounts, so everyone using the same copy shares the same data.
* Due dates are stored as text, so assignments are not sorted by date.
