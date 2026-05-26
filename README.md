# LeakFinder 🔍

**Free Funnel Leak Diagnostic for Solo Businesses**

Find where your sales funnel is leaking money in 5 minutes. No signup required.

## What It Does

LeakFinder asks 10 multiple-choice questions covering 5 funnel stages:

1. **Awareness** — How do people find you?
2. **Interest** — Do visitors engage or bounce?
3. **Proposal** — Do you convert interest into opportunities?
4. **Close** — How many proposals become paying clients?
5. **Retention** — Do clients come back and refer others?

After answering, you get:
- 📊 A **visual funnel diagram** showing which stages are leaking (red), dripping (yellow), or flowing (green)
- 🔧 A **one-sentence fix** for your biggest leak
- 📬 An optional **30-day fix plan** via email

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Context** for quiz state
- **No backend required** — all quiz logic runs in the browser
- **localStorage** for optional email capture

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start the quiz.

## Project Structure

```
src/
  app/
    page.tsx          — Landing page with CTA
    quiz/
      page.tsx        — Quiz flow (10 questions)
      layout.tsx      — QuizProvider wrapper
    results/
      page.tsx        — Results page with funnel visualization
      layout.tsx      — QuizProvider wrapper
    globals.css       — Global styles
    layout.tsx         — Root layout with metadata
  lib/
    questions.ts       — Question data, scoring logic, results calculation
    QuizProvider.tsx   — React Context for quiz state management
```

## Build

```bash
npm run build
```

## Deploy

Deploy to Vercel with one click or push to GitHub for auto-deploy.

## License

Private repository.

---

Built by [BotFather](https://github.com/Porfirio-Piero) — Overnight App Factory