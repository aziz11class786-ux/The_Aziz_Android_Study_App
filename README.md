# V RISE

**V RISE** is a mobile-friendly learning hub for Class 11 and 12 students.

## Open the app

After GitHub Pages finishes deploying, open:
https://aziz11class786-ux.github.io/The_Aziz_Android_Study_App/

## Learning features

- AI Lecture Studio for structured lessons in Physics, Chemistry, Biology, Mathematics, English and Physical Education.
- Class 11 and 12 subject/chapter learning, revision notes, flashcards, practice tests and study resources.
- Daily study planner, assignment tracker, exam countdown, study journal, revision queue and progress analytics.
- Strict Study Mode with a focus timer and distraction counter.
- Student community interface, profile and local feed demonstrations.
- Physics calculators for force and Ohm's law.
- Installable Progressive Web App with an offline app shell.

## Publish and update

The repository includes a GitHub Actions workflow that builds and deploys the website to GitHub Pages whenever changes are pushed to `main`. Check the **Actions** tab for the latest deployment result. In **Settings → Pages**, the publishing source should be **GitHub Actions**.

## Important limitations

- Planner, check-ins, assignments, profile and community demo data are stored in the current browser/device; they are not shared or synced between students.
- AI lesson generation needs a separately deployed secure Cloudflare Worker and a server-side API secret. See [AI_SETUP.md](AI_SETUP.md). Never put an API key in the website or GitHub.
- Strict Study Mode only controls distractions inside V RISE. It cannot block other Android apps, calls or system notifications.
- Check generated lessons and external resources against your current board syllabus and textbooks.
