# Agan Branding Portfolio & Design Services Website — Implementation Plan

> **For agentic workers:** Implementing task-by-task following the approved spec.

**Goal:** Build an Awwwards-grade, editorial light-mode portfolio and marketing website for **Agan Branding** (by Muhammad Ivan Banalfa, `@aganbranding` / `@vanbnlf`) in `D:\AGANBRANDING\website` using all real assets from `D:\AGANBRANDING`.

**Architecture:** Static Vite + React + TypeScript single-page editorial application with hash-synced full-screen case studies (`#karya/<slug>`), bespoke modular CSS custom-property styling, a single typed data layer (`src/data/site.ts` and `src/data/projects.ts`), pure tested business logic (`src/lib/brief.ts`, `src/lib/projects.ts`), and `oxlint` + `@cloudflare/oxlint-config`.

**Tech Stack:** Vite, React 19, TypeScript (strict), Vitest, Oxlint (`oxlint` + `@cloudflare/oxlint-config`), Python (`PIL` + `pypdfium2`) for one-shot asset preparation.

**Spec:** `D:\AGANBRANDING\website\docs\superpowers\specs\2026-11-27-agan-branding-portfolio-design.md`

## Tasks
1. Project Scaffolding, Specs, & Strict Oxlint Setup
2. Real Asset Extraction & Optimization Pipeline
3. Typed Data Layer & Tested Pure Logic (TDD)
4. Design System CSS & Core Editorial Components
5. End-to-End Verification & Smoke Check
