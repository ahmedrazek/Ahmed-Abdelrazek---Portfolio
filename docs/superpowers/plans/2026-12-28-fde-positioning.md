# FDE Positioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Refresh the site from the December 2026 CV and present it for Forward Deployed Engineer roles.

**Architecture:** Content lives in `src/content/site.ts`; one optional field is added to `Project` and shown in the dialog. Metadata and the share image already read from `site.profile`.

**Tech Stack:** Next.js 14, TypeScript, Vitest.

**Spec:** docs/superpowers/specs/2026-12-28-fde-positioning-design.md

## Global Constraints
- Headline exactly "Forward Deployed Engineer"; past job titles unchanged.
- No claims the CV or current site does not state.
- None of: 747K, 771K, 630K, 79 bookings, 115 visa orders, 100 rides.
- The CV PDF is not added to `public/`.

## Review Focus
- Projects without a result must show no empty "Result" heading.
- Three-word headline at 375px must not overflow.
- Page title, description and share image must show the new headline.
- Nothing may still describe Camino as current.
- Share image text must fit 1200x630.

### Task 1: Content and result field
**Files:** Modify `src/content/{types,site,site.test}.ts`, `src/components/sections/{project-dialog,sections.test}.tsx`
**Interfaces:** Produces `Project.result?: string`.
- [ ] Add failing tests: `site.profile.title` is "Forward Deployed Engineer"; `JSON.stringify(site)` contains none of the volumes; Camino periods are "Mar 2026 – Nov 2026"; Red Software is "Jun 2024 – May 2025"; only saldwich and adlyfy have `result`; skills contain "RAG" and "LLM evals"; dialog renders "Result" only when `result` is set.
- [ ] `npm test` fails.
- [ ] Add the field, render a "Result" block after "What I built", rewrite the copy.
- [ ] `npm test`, `npm run lint`, `npm run build` pass; commit.

### Task 2: Browser check
- [ ] Serve the build; screenshot at 1440 and 375 wide; no horizontal scroll; open the Saldwich and Camino dialogs; view `/opengraph-image`; fix what fails, commit, push.
