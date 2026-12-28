# AI Workflow Platform (internal codename: NexaFlow)

> **Naming note:** NexaFlow is a temporary repository/service codename only. It is not the selected public product brand and must not be used for launch or marketing until naming and trademark checks are complete.

NexaFlow is an AI-first business workflow platform. Describe a business process, design an agent-powered workflow, test it, and run it with human approval where needed.

## MVP foundation

- **Web app:** Angular 19 + TypeScript
- **API:** Java 21 + Spring Boot 3.4
- **Data:** PostgreSQL
- **Cache / coordination:** Redis
- **Local environment:** Docker Compose

This repository starts as a modular monolith. Workflow orchestration (Temporal), integrations (Gmail, Google Drive, Google Sheets, Slack, webhooks), model providers, multi-tenancy and billing will be added in subsequent increments.

## Run locally

Requirements: Docker Desktop and Node.js 20.19+ / 22.12+ (for the frontend), Java 21 and Maven (if running services outside Docker).

```bash
docker compose up --build
```

- Frontend: http://localhost:4200
- API health: http://localhost:8080/api/health
- PostgreSQL: localhost:5432
- Redis: localhost:6379

Copy `.env.example` to `.env` and change credentials before using this beyond local development.

## Repository layout

```
apps/web/       Angular application
services/api/   Spring Boot API
infra/          Local infrastructure
```

## Product principle

NexaFlow should not merely generate a flowchart. It should understand the business outcome, propose a workflow, explain each step, simulate execution, request approval for sensitive actions, and provide traceable execution history.

## Security baseline

Never commit API keys, OAuth tokens, passwords or production data. Credentials must be stored encrypted server-side. Every external action will require scoped permissions and auditable execution records.
