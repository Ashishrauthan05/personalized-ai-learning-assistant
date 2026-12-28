# Personalized AI Learning Assistant

A college major project prototype using React, Node.js, Express, and MySQL. It includes a student dashboard, an introductory computer science quiz, an admin content area, document ingestion, and a local semantic RAG tutor.

## What works in this first milestone

- Dashboard with study goal, weekly activity, topic mastery, and recommendations.
- Intro to Computer Science quiz with score feedback and topic-level progress changes.
- Admin content area for uploading local course files and reviewing or removing indexed resources.
- PDF and DOCX text extraction, plus TXT, Markdown, CSV, JSON, HTML, XML, YAML, and LOG support.
- MySQL storage for extracted source chunks and Ollama embedding vectors.
- AI Tutor cosine similarity search scoped to the selected subject, with source citations.
- Subject-specific quiz progress persisted per browser learner profile and used to adapt tutor depth and examples.
- Flashcards, progress, and profile pages with sample course data.
- Express API endpoints for health, dashboard, quiz loading and submission, and tutor questions.
- MySQL schema for the next persistence milestone.

Without MySQL, the dashboard, quiz, and tutor use sample data. With MySQL configured, learner progress is saved under a browser-specific local profile key, and uploaded course material is stored in MySQL. This prototype does not yet have student account sign-in; different browser profiles receive separate progress records. The Admin content screen uses a separate server-side key.

## Requirements

- Node.js 22.12 or newer.
- npm.
- MySQL 8, when you are ready to connect the database.

## Run the app

From this project folder, install dependencies:

    npm install

Start the backend in one terminal:

    npm run dev:backend

Start the frontend in a second terminal:

    npm run dev:frontend

Open the local address printed by Vite, normally http://localhost:5173. The frontend forwards API requests to the Express server at http://localhost:4000.

## Optional MySQL setup

1. Create a local MySQL database and user.
2. Copy backend/.env.example to backend/.env, fill in the MySQL connection values, and set a random `ADMIN_UPLOAD_TOKEN` of at least 24 characters. Generate one in PowerShell with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and keep it private.
3. Run backend/database/schema.sql in MySQL Workbench or the MySQL command line. It creates the demo Computer Science subject and topics.
4. Install [Ollama](https://ollama.com/download) and download the configured models:

       ollama pull qwen3.5:4b
       ollama pull nomic-embed-text

5. Restart the backend and open http://localhost:4000/api/health to see the connection status.

In **Admin content**, enter the configured admin key, choose a subject, and select one or more files from the device. The student **AI Tutor** also has an **Add files** button for personal study materials. Supported formats are PDF, DOCX, TXT, Markdown, CSV, JSON, HTML, XML, YAML, and LOG. The server extracts each file's text, splits it into overlapping chunks, creates vectors with Ollama `/api/embed`, then saves both chunks and embeddings in `resource_chunks`. File size is limited to 12 MB per file and extracted text to 1,000,000 characters. Scanned or image-only PDFs need OCR before upload. Admin uploads are shared course content; student uploads are private to that browser profile and only included in that learner's library and tutor search. The admin screen can list indexed files and delete a file together with its stored vectors.

In **AI Tutor → Course content**, students can browse uploaded materials. Tutor questions are embedded with the same model and ranked against saved chunks using cosine similarity, limited to the selected subject. The top matching passages are sent to the configured Ollama chat model with numbered source citations. Quiz submissions update `topic_mastery`; the tutor uses progress for the selected subject to simplify explanations for topics below 60% mastery or add a deeper application for strong progress.

The first call after changing `OLLAMA_EMBEDDING_MODEL` re-embeds chunks whose saved model name differs. Keep the embedding model stable after indexing for consistent vector comparison.

The admin key is a shared development gate, not a separate email/password administrator login. Student progress is tied to a browser profile key, not a student account; full ERP account authentication remains a separate milestone. Do not commit backend/.env. The included .gitignore excludes environment files.

## API routes

- GET /api/health
- GET /api/dashboard
- GET /api/quizzes/intro-cs
- POST /api/quizzes/intro-cs/submit
- POST /api/tutor/ask
- GET /api/subjects
- GET /api/subjects/:subjectId/progress
- GET /api/resources
- GET /api/resources/:resourceId
- GET /api/admin/content (requires `X-Admin-Token`)
- POST /api/admin/resources/upload (requires `X-Admin-Token`)
- POST /api/student/resources/upload (uses the browser learner profile key)
- DELETE /api/admin/resources/:resourceId (requires `X-Admin-Token`)

## Suggested next milestones

1. Add full student sign-in and account recovery to replace the local browser profile key.
2. Add OCR for scanned PDFs and richer document formats such as PowerPoint and Excel.
3. Add evaluation notes, screenshots, and the college project report.

Mastery uses a simple, transparent rule: combine the previous topic score and the latest quiz score, giving the previous score 65% weight and the latest score 35%. This is a prototype rule, not a trained knowledge-tracing model. The admin key is a development gate for content management, not a replacement for a full administrator account system.
