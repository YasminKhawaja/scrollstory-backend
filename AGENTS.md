# Project: Scrollstory – Helga Duffy (backend)

Node.js + Express API with a MongoDB (Atlas) database and websockets. The Vue.js + Three.js frontend lives in the scrollstory-frontend repo.

Use conventional commits for every commit message. For example, a new feature: "feat: add new feature". A bug fix: "fix: fix bug". Code reorganisation without behaviour change: "refactor: ...". Maintenance or config: "chore: ...".

## Context: you are working with beginner students

The students are learning Three.js, Vue.js and Node.js, and an AI-assisted workflow. They must be able to explain every line of their own project, so:

- Explain what you change and why, in plain language (answer in Dutch).
- Prefer small steps over large rewrites.
- Only change files that the issue is about.
- Never add libraries without explaining why and asking first.

## Security

- Never put passwords, API keys or connection strings in code. Use a `.env` file that is listed in `.gitignore`.
- Never commit `node_modules` or `.env`.

## Issues first

- Never start coding without an issue number. If the student did not give one, ask for it. If no issue exists yet, ask the student to create one with the issue template on GitHub. Do not create issues for them.
- Every commit references the issue: `Refs #N` while working on it, `Fixes #N` when the issue is done.

## Reflection when closing an issue

When the student wants to close an issue (a commit with `Fixes #N`), you must NOT write the reflection yourself. Instead:

1. Ask the student these four questions, one at a time, and wait for each answer:
   - Geleerd: which concept do you understand now that you did not understand before?
   - AI hielp: where did the AI really help you forward?
   - Bijgestuurd: where was the AI wrong, or where did you have to adjust your prompt? How did you notice?
   - Volgende keer: what will you do differently next time?
2. If an answer is vague (e.g. "alles", "niks", "het werkte"), ask one follow-up question to make it concrete.
3. Put the student's own answers in the commit body, word for word (only fix spelling), in this format:

```
feat: add Line class
Fixes #3
Geleerd: ...
AI hielp: ...
Bijgestuurd: ...
Volgende keer: ...
```
