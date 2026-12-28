# Product positioning and competitive notes

**Status:** working strategy, 28 December 2026  
**Product name:** not selected. "NexaFlow" is an internal repository codename only.

## Product direction

Build a web SaaS that turns a company's business intent into a working operational system:

1. Understand the business outcome, actors, data, constraints and exceptions.
2. Produce one structured **Business Blueprint** as the source of truth.
3. Generate the data model, user-facing workspace, AI agents and workflow graph from that blueprint.
4. Simulate the process with sample data and expose assumptions, missing information and failure paths.
5. Require explicit human approval for consequential external actions.
6. Deploy, monitor and evolve the system from natural-language change requests, keeping all generated parts synchronized.

The product is not simply a prompt-to-flowchart generator, a chatbot, or a code generator.

## Competitive reality to account for

This is an initial public-web scan, not a complete market or legal clearance exercise.

- **Operly** presents agents, internal apps, tables and automations in one platform, with connectors, governance and self-hosting. This is a close competitor to the broad "agents + apps + workflows" concept. Sources: https://operly.dev/ and https://www.operly.dev/product/automations/
- **Orvanta** positions itself as an agentic orchestration layer with visual, code and BPMN workflow authoring, real system integrations, human approvals, execution history and governance. This overlaps strongly with the orchestration and control layer. Sources: https://orvanta.ai/ and https://docs.orvanta.cloud/concepts/overview/
- **Orkestria** is already used by AI-first CRM and project/workforce management offerings, so it is not a suitable fallback name. Sources: https://orkestria.com/ and https://github.com/dragent/Orkestria

## Differentiation hypothesis

The strongest hypothesis is the **Business Blueprint**: one editable, versioned business model from which the platform generates and maintains the app interface, data schema, agents, workflows, permissions and tests together.

The user should be able to say "change the customer onboarding process so that high-risk cases need manager approval" and receive a proposed, reviewable change across all affected components—not an isolated workflow edit.

This is a hypothesis to validate with target users, not yet a proven moat. Potential long-term defensibility comes from:
- reusable, domain-aware business blueprints and templates;
- a consistent change-impact engine across UI, data, agents and workflows;
- execution traces and evaluations that improve reliability;
- a tested library of secure integrations and policy controls.

## MVP sequence

1. Persist workflow drafts and retrieve them.
2. Add editable workflow steps and validation rules.
3. Introduce the Business Blueprint schema and versioning.
4. Add a real model provider behind a provider-neutral interface.
5. Generate a first internal app and data schema from the same blueprint.
6. Simulate execution and capture test results.
7. Only then add live integrations and production execution.

## Naming guardrails

Do not choose a name based only on an available domain or a quick web search. Before public use, check exact and similar marks in INPI and EUIPO, relevant software/SaaS classes (especially classes 9 and 42), company names, domains and major app stores. Obtain professional legal clearance if the product is to be commercialised.
