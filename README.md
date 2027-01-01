# V RISE

V RISE is a mobile-friendly student learning hub for Class 11 and 12 learners.

## Features
- AI Lecture Studio interface for structured lessons (requires a separately deployed secure AI Worker).
- Subject and chapter learning, revision notes, flashcards, practice tests and study resources.
- Study planner, task tracking, focus timer, analytics and Strict Study Mode.
- Student community interface, profiles and local feed demonstrations.
- Exam countdown, assignment tracker, daily study check-in, Physics force calculator and Ohm's law calculator.
- Installable Progressive Web App with offline app-shell caching.

## Publish
This repository is configured as a static website for GitHub Pages. Enable Pages from the repository's Settings → Pages and select the main branch/root (or the configured GitHub Actions workflow, if used).

## Important limitations
- Planner, check-ins, assignments, community posts and profile data are stored locally in the browser and are not synced between students or devices.
- The AI Lecture Studio requires a separately deployed secure server. Never place API keys in this repository or browser code. See [AI_SETUP.md](AI_SETUP.md).
- Strict Study Mode controls distractions inside this website only; it cannot block other Android apps, calls or notifications.
- Verify lessons and resources against the latest official board syllabus and textbooks.

