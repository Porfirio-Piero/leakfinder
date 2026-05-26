# PRD: LeakFinder — Quick Funnel Leak Diagnostic for Solo Businesses

**Product:** LeakFinder  
**Type:** Free SaaS Tool (Traffic + Lead Capture)  
**Build Estimate:** 3-4 hours  
**Date:** 2026-05-26  
**Consiglio Task:** task-057  

---

## Problem Statement

Solo founders and freelancers don't know WHERE they're losing money. They think they have a sales problem, but it's actually a "leaking bucket" problem. A r/Entrepreneur post about this got 160 upvotes — people resonate deeply with this pain.

Existing analytics tools (Google Analytics, Mixpanel) are overkill. CRMs (HubSpot, Salesforce) are bloated. Nobody offers a simple "5-minute checkup" that tells you exactly where your funnel is leaking.

## Solution

A free, anonymous, 5-minute funnel diagnostic quiz. No signup required. No dashboard. No learning curve. Answer 10 questions, get a visual funnel diagram showing your biggest leak and a one-sentence fix.

**Key architectural decisions:**
- ✅ No user accounts or login system
- ✅ No backend server for storing data
- ✅ All quiz logic runs entirely in the browser
- ✅ Results computed instantly on-device, no server calls
- ✅ Single-user tool, no collaboration features

## P0 Features (3 max)

### 1. Funnel Diagnostic Quiz
- 10 multiple-choice questions covering 5 funnel stages: Awareness → Interest → Proposal → Close → Retention
- 2 questions per stage
- Radio button answers scored 1-5 (1 = major leak, 5 = flowing well)
- Progress bar showing completion
- Anonymous — no account needed, no signup, no login

### 2. Visual Funnel Diagram
- Vertical funnel graphic showing each stage
- Color-coded bars: 🔴 Red (leaking), 🟡 Yellow (dripping), 🟢 Green (flowing)
- Biggest leak highlighted with pulsing animation
- Score summary per stage

### 3. One-Sentence Fix + Resource Link
- For the worst-leaking stage, show one actionable fix sentence
- Link to a relevant free resource (blog post, template, tool) for that specific leak
- "Share your results" button (generates a shareable image or link)
- Optional email form for lead capture (browser-only, no server storage)

## Out of Scope (P1/P2 — Later)

- **P1 (Next iteration):** Email drip sequence for "deep dive" offering, saved results via browser storage, history tracking
- **P2 (Future):** Industry-specific benchmarks, team/org version, PDF export, A/B testing of the quiz itself

## User Flow

```
Landing Page → "Start Your 5-Minute Checkup" CTA
  → Question 1 (Awareness) → Question 2 (Awareness)
  → Question 3 (Interest) → Question 4 (Interest)
  → Question 5 (Proposal) → Question 6 (Proposal)
  → Question 7 (Close) → Question 8 (Close)
  → Question 9 (Retention) → Question 10 (Retention)
  → Results Page: Visual Funnel + Biggest Leak + One Fix
  → Email Capture (optional): "Get Your 30-Day Funnel Fix Plan"
```

## Technical Design

### Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **State:** React useState + useContext (quiz state)
- **Storage:** None needed (anonymous quiz) — results computed client-side in browser memory
- **Charts:** CSS-only funnel visualization (no chart library needed)
- **Deployment:** Vercel

### Architecture
```
app/
  page.tsx              — Landing page with CTA
  quiz/
    page.tsx            — Quiz flow (10 questions)
    QuizProvider.tsx    — Context for quiz state
    questions.ts        — Question data
  results/
    page.tsx            — Results page with funnel visualization
  api/
    subscribe/route.ts  — Email capture endpoint (future: Resend)
components/
  FunnelDiagram.tsx     — Visual funnel component
  ProgressBar.tsx       — Quiz progress indicator
  EmailCapture.tsx       — Optional email form
```

### Quiz Scoring Logic
```typescript
// Each answer scored 1-5
// Stage score = average of 2 questions
// Overall = average of all 5 stages
// Color: Red (1-2.5), Yellow (2.5-3.5), Green (3.5-5)
// Biggest leak = lowest scoring stage
```

### Questions (Draft)

**Awareness Stage:**
1. "How do people typically find out about your business?" (1=Only word of mouth → 5=Multiple active channels)
2. "How consistently are new prospects discovering you each week?" (1=Maybe 1-2/month → 5=Steady stream daily)

**Interest Stage:**
3. "When someone visits your site or profile, how often do they reach out or subscribe?" (1=Almost never → 5=Regularly)
4. "Do you have a clear 'next step' for interested visitors?" (1=Not really → 5=Yes, clear CTA everywhere)

**Proposal Stage:**
5. "How do you handle initial conversations with potential clients?" (1=Wing it each time → 5=Documented process)
6. "What percentage of interested leads get a proposal/quote?" (1=Less than 25% → 5=Over 75%)

**Close Stage:**
7. "How often do proposals turn into paying clients?" (1=Less than 1 in 5 → 5=More than 3 in 5)
8. "What happens after you send a proposal?" (1=Wait and hope → 5=Follow-up system in place)

**Retention Stage:**
9. "Do clients come back or refer others?" (1=Rarely → 5=All the time)
10. "What's your process after completing a project/sale?" (1=Nothing → 5=Check-in and referral ask)

## Monetization Strategy

1. **Free forever** — the diagnostic is the hook
2. **Email capture** → "30-Day Funnel Fix Plan" as lead magnet (future paid course/consulting)
3. **SEO play** — "funnel diagnostic", "funnel leak test", "where am I losing money" → drives traffic to other products
4. **Referral engine** — "Share your results" generates backlinks and social proof

## Success Metrics

- 100 quiz completions in first week
- 20% email capture rate from results page
- 50+ social shares
- Top 3 Google ranking for "funnel leak diagnostic"

## Landing Page Copy

**Headline:** "Find Your Funnel's Biggest Leak in 5 Minutes"  
**Subheadline:** "Answer 10 questions. Get a visual showing exactly where you're losing money. No signup required."  
**CTA Button:** "Start Your Free Checkup"  
**Social Proof:** "160+ entrepreneurs already know they have a leaking bucket problem. Do you?"

## Design Notes

- **Color Palette:** Blue (#3B82F6) for trust, Green (#10B981) for healthy, Red (#EF4444) for leaks, White/Gray background
- **Typography:** Inter font, clean and professional
- **Mobile-first:** Quiz must work perfectly on phone (most solopreneurs will take it on mobile)
- **Animation:** Funnel bars animate in on results page, biggest leak pulses
- **No dark mode initially** — keep it simple

## SEO Strategy

- Target keywords: "funnel leak diagnostic", "where am I losing money", "sales funnel checker", "funnel health test"
- Meta title: "Free Funnel Leak Diagnostic — Find Where You're Losing Money"
- Meta description: "5-minute quiz shows solopreneurs exactly where their sales funnel is leaking. Free, no signup required."
- Schema markup for interactive tool
- Blog post: "5 Funnel Leaks Every Solopreneur Has (And How to Fix Them)"

## Build Order (3-4 hours)

1. **Hour 1:** Project setup + landing page + quiz data model
2. **Hour 2:** Quiz flow (10 questions with progress)
3. **Hour 3:** Results page + funnel visualization
4. **Hour 4:** Email capture CTA + polish + deploy to Vercel

---

*PRD by BotFather — Overnight App Factory Phase 2 (Product Owner)*
*Validated against: ≤8h build, ≤3 P0 features, no backend+login combo*