# LINE Reveal Implementation Plan

> **For agentic workers:** Use executing-plans for inline implementation. Steps use checkbox syntax.

**Goal:** Turn the outgoing message into the wedding card after one tap.

**Architecture:** Keep Index’s existing open gate. Stage the sequence locally inside HeroSection with one persistent bubble/card element, using the existing motion library for layout and color interpolation.

**Tech Stack:** React, TypeScript, Framer Motion, CSS, Vitest.

**Spec:** `docs/superpowers/specs/2026-11-25-line-reveal-design.md`

## Global Constraints

Both languages, existing wedding date formatter, no new dependencies, no invented private dialogue. Guests can navigate away immediately.

## Review Focus

Check skipping mid-sequence, reduced motion, changing language mid-sequence, leaving before timers finish, and narrow screens with larger text.

### Task: Stage and verify the reveal

- [ ] In `src/test/invitation.test.tsx`, add focused coverage for reaching the card by skip, natural completion and reduced motion. Check language changes preserve the stage and unmount clears pending transitions.
- [ ] Run the focused tests before implementing and confirm the missing reveal causes failure.
- [ ] In `src/components/wedding/HeroSection.tsx`, sequence the localized group greeting, private exchange, and final card. Reuse `groupMessages`, `privateMessages`, and `formatWeddingDate`. Keep one element mounted from outgoing message to stationery; put a keyboard-accessible skip control outside the animated content and restore focus appropriately.
- [ ] In `src/components/wedding/invitation.css`, style the bubble tail and paper state. Coordinate the hero’s existing name animation with the reveal; reserve space to avoid shifting the following sections. Add the skip label in `locales/en.ts` and `locales/id.ts`.
- [ ] Run the focused tests, full suite, app TypeScript check, lint and build. Inspect the opening at phone width and with enlarged text in a browser when available; distinguish device-tested results from source checks.
