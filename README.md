# Think First

Think First is an interactive educational prototype of an AI learning assistant for college students. It is designed to support independent critical thinking: students describe a problem, explain what they have already tried, work through guided stages, and only then review a complete solution.

This is an academic prototype. It does **not** call a live AI API, and it does not include authentication or a database. Responses are simulated from predefined content and kept in local React state for the current browser session.

## Purpose

Traditional chatbots often provide finished answers immediately. Think First is organized around four learning stages:

1. **Understand the problem** — Clarify the struggle and prior attempts.
2. **Explore and receive guidance** — Use progressive hints and conceptual explanations.
3. **Explain your reasoning** — Describe a thought process and proposed solution.
4. **Review and reflect** — Inspect a complete solution and capture what was learned.

Students can still request a hint, a conceptual explanation, a worked example, or the full solution. Support is available without forcing a single path.

The included programming demonstration is a JavaScript loop that skips the last item in an array (a common off-by-one error).

## Technology stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- next-themes (light, dark, and system theme)

## Folder structure

```text
src/
  app/                      App Router pages and global styles
    about/page.tsx          About Think First
    layout.tsx              Fonts, metadata, and providers
    page.tsx                Welcome workspace or active session
  components/
    about/                  About page content
    layout/                 Sidebar, shell, theme toggle, prototype banner
    providers/              Theme, learning state, and app providers
    ui/                     shadcn/ui primitives
    workspace/              Welcome screen, session UI, messages, stages
  lib/
    mock/                   Topics, seed sessions, demo problem, responses
    types/                  Shared TypeScript types
    learning-engine.ts      Simulated assistant logic
    stages.ts               Stage metadata
  hooks/                    Reserved for additional client hooks
PROMPT_LOG.md               Verbatim record of the initial development prompt
```

## Local development

Requirements: Node.js 20 or later, and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run lint
npm run build
npm start
```

## Using the prototype

1. On the home screen, review the prefilled programming demonstration or enter your own problem.
2. Add what you have already tried, choose a topic, and start a learning session.
3. Move through the four stages, optionally requesting hints or examples.
4. Use **New learning session** in the sidebar to return to the welcome workspace.
5. Open **About Think First** for the project rationale.

A banner at the top of the app identifies this as an interactive educational prototype with simulated responses.
