# ICGC Universe — AI lecture server setup

The website now contains an AI Lecture Studio for Class 11 and 12: Physics, Chemistry, Biology, English, Physical Education and Mathematics. The browser app does **not** contain an AI secret. Real generation requires deploying the Worker below and configuring an API key.

## Deploy the secure endpoint (Cloudflare Workers)

1. Create a Cloudflare account and create a Worker.
2. Copy the code from `worker/src/index.js` into the Worker editor and deploy it.
3. In Worker **Settings → Variables and Secrets**, add:
   - Secret: `OPENAI_API_KEY` — your OpenAI API key. Never put this in the website or GitHub.
   - Variable: `APP_ORIGIN` — the exact public website origin, for example `https://YOUR-USERNAME.github.io` (no path or trailing slash). Set the exact origin shown in the browser address bar.
   - Optional variable: `OPENAI_MODEL` — defaults to `gpt-6.3-astra` (a supported model; check current model availability before changing it).
4. Redeploy the Worker after setting variables. The endpoint is `https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/api/lesson`.
5. Open ICGC Universe → AI Lecture Studio. Paste the endpoint URL and save it.

## Important

- OpenAI API usage may cost money. Set usage limits/budget alerts in the API account before sharing publicly.
- Do not publish API keys in GitHub, HTML, JavaScript, screenshots or messages.
- The endpoint requires an exact `APP_ORIGIN`, checks the request origin, accepts JSON only and rejects oversized requests. This is still not a complete public production service. Before inviting the world, add per-user authentication, rate limits, abuse protection, monitoring and privacy controls. CORS alone is not authentication.
- AI can make mistakes. Students should cross-check lessons against the latest official syllabus and textbooks.
- GitHub Pages hosts the static website; it does not run this Worker automatically.
