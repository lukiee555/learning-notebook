---
title: Approach to Front-End High-Level Design
summary: A six-step path from understanding requirements to making architectural and technical decisions, worked through on a Movie Search app.
tags: Requirements, Scoping, Architecture, Components, Data & APIs, Tech & NFRs
order: 2
added: 2026-10-08
updated: 2026-10-08
---

## Visual

![Six-step front-end HLD approach: 1 Requirement analysis (functional and non-functional), 2 Scoping and prioritization (MVP vs future), 3 System architecture (browser, frontend, backend API, external services), 4 Modules and components, 5 Data design, APIs and protocols, 6 Tech choices and cross-cutting concerns. A Movie Search web app example walks through each step.](images/frontend-hld-six-step-approach.webp "Six HLD steps with a Movie Search example.")

## Quick Revision

1. **Requirements:** functional (core flows, users) and non-functional (speed, responsive, accessibility, security, SEO, offline, i18n, monitoring).
2. **Scope:** pick the MVP; park the rest as "future" (watchlist, login, recommendations).
3. **Architecture:** SPA, SSR or SSG; monolith or micro frontends; how the frontend talks to the backend and outside services.
4. **Modules and components:** app shell, feature modules, shared components, routing, state and how data is shared.
5. **Data and APIs:** protocol (REST, GraphQL, gRPC, SSE/WebSocket), endpoints, request and response shape, status codes, pagination, debouncing, errors and retries.
6. **Tech choices and cross-cutting concerns:** framework, state, build tool, design system, folder structure, deployment; then performance, security, accessibility, testing, analytics and CI/CD.

## Example: movie search app

- **MVP:** search by name, list of results, movie details, works on mobile and desktop.
- **Targets:** results in under 2 seconds, accessible, HTTPS only, survives high traffic.
- **Components:** `App → Header, Router, Footer`; search page (`SearchBar, Filters, MovieList → MovieCard`); details page (`MovieInfo, Cast, SimilarMovies`).

```http
GET /api/movies?q=avengers
{ "results": [{ "id": 1, "title": "Avengers", "poster": "...", "rating": 8.5 }] }
```

For the interview checklist with time per step, use [RADIO](radio-framework.md).
