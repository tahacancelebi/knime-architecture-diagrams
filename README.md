# KNIME Workbench — Architecture Diagrams

Interactive UML architecture diagrams for the KNIME Workbench project, built as part of the BBM485 Software Architectures course (T2 report).

## Diagrams

| Diagram | Route | Description |
|---------|-------|-------------|
| Context Diagram | `/diagrams/context` | System boundaries and external actors |
| Module View | `/diagrams/module-view` | UML Package diagram — subsystem decomposition |
| C&C View | `/diagrams/cc-view` | UML Component diagram — runtime components |
| Deployment View | `/diagrams/deployment` | UML Deployment diagram — node/artifact mapping |
| QA Scenario | `/diagrams/qa-scenario` | Quality attribute scenario flowchart |

## Tech Stack

- **Next.js 14** — App Router
- **Turborepo** — Monorepo tooling
- **Tailwind CSS + shadcn/ui** — Styling
- **TypeScript**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/diagrams](http://localhost:3000/diagrams) to view the diagrams.

## Project Structure

```
apps/
  web/          # Next.js app with diagram pages
packages/
  ui/           # Shared UI components (shadcn/ui)
  eslint-config/
  typescript-config/
```
