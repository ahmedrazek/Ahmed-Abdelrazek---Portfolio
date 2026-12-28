# CV refresh and Forward Deployed Engineer positioning

Status: awaiting approval

## Intent
Bring the site up to date with the December 2026 CV, and present the same work
for Forward Deployed Engineer (FDE) roles: take a customer's problem, ship into
their workflow, show the result.

## Non-goals
No visual redesign, no new pages. No invented claims (no meetings, on-site
visits or stakeholder work that the CV or current site does not state).

## Approaches
- **A. FDE first (chosen):** FDE headline; projects read problem, shipped, result.
  Strongest for FDE roles, weaker for pure backend ones.
- B. Keep the backend headline with an FDE line: safer, easy to miss.
- C. Separate /fde page: two versions to maintain.

## Changes
- Headline "Forward Deployed Engineer"; tagline, about text and page metadata to
  match. Past job titles stay as held.
- Hero still says who it is from the facts: backend, full-stack and AI.
- Projects: rewrite summary, problem and points around the customer problem. Add an
  optional "Result" shown in the project dialog, only where the CV gives one.
- "What I own" and "Work with me": lead with AI in real workflows and taking over
  or building a product end to end.
- Camino: period Mar 2026 – Nov 2026, no "present" or "right now" wording.
- Red Software: ends May 2025.
- Skills: add RAG and LLM evals.

## Kept although the CV omits them
Food safety platform (anonymous), Upwork freelancing, PayTabs.

## Client numbers
Order, booking, visa, ride and payment volumes stay off the site unless the owner
says the clients agree. The 70% auto-routing share and "3 products" are included.
The CV PDF contains the volumes, so it is not added to the public folder until
they are cleared or a copy without them exists.

## Left to the builder
Exact wording. Update the content tests to match; lint, tests and build must pass,
then check desktop and 375px in a browser.
