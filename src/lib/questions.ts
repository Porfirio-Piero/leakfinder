export interface Question {
  id: number;
  stage: 'awareness' | 'interest' | 'proposal' | 'close' | 'retention';
  stageLabel: string;
  question: string;
  options: {
    label: string;
    score: number;
  }[];
}

export const questions: Question[] = [
  // Awareness Stage
  {
    id: 1,
    stage: 'awareness',
    stageLabel: 'Awareness',
    question: 'How do people typically find out about your business?',
    options: [
      { label: 'Only through word of mouth', score: 1 },
      { label: 'One main channel (e.g., referrals or social)', score: 2 },
      { label: 'A couple of channels I actively use', score: 3 },
      { label: 'Several channels, but not all consistent', score: 4 },
      { label: 'Multiple active channels driving steady traffic', score: 5 },
    ],
  },
  {
    id: 2,
    stage: 'awareness',
    stageLabel: 'Awareness',
    question: 'How consistently are new prospects discovering you each week?',
    options: [
      { label: 'Maybe 1-2 per month', score: 1 },
      { label: 'A few per month, but unpredictable', score: 2 },
      { label: 'A steady trickle of a few per week', score: 3 },
      { label: 'Consistent flow, multiple per week', score: 4 },
      { label: 'Steady stream daily', score: 5 },
    ],
  },

  // Interest Stage
  {
    id: 3,
    stage: 'interest',
    stageLabel: 'Interest',
    question: 'When someone visits your site or profile, how often do they reach out or subscribe?',
    options: [
      { label: 'Almost never — most bounce', score: 1 },
      { label: 'Occasionally, but I don\'t track it', score: 2 },
      { label: 'Sometimes — maybe 1 in 10', score: 3 },
      { label: 'Fairly often — I get regular inquiries', score: 4 },
      { label: 'Regularly — my conversion rate is solid', score: 5 },
    ],
  },
  {
    id: 4,
    stage: 'interest',
    stageLabel: 'Interest',
    question: 'Do you have a clear "next step" for interested visitors?',
    options: [
      { label: 'Not really — they figure it out', score: 1 },
      { label: 'There\'s a contact form somewhere', score: 2 },
      { label: 'I have a basic CTA, but it could be better', score: 3 },
      { label: 'Yes, clear CTA on most pages', score: 4 },
      { label: 'Yes, clear CTA everywhere with multiple touchpoints', score: 5 },
    ],
  },

  // Proposal Stage
  {
    id: 5,
    stage: 'proposal',
    stageLabel: 'Proposal',
    question: 'How do you handle initial conversations with potential clients?',
    options: [
      { label: 'Wing it each time', score: 1 },
      { label: 'I have a rough script but rarely follow it', score: 2 },
      { label: 'I follow a general process but it varies', score: 3 },
      { label: 'Solid process, I follow it most of the time', score: 4 },
      { label: 'Documented, repeatable process I stick to', score: 5 },
    ],
  },
  {
    id: 6,
    stage: 'proposal',
    stageLabel: 'Proposal',
    question: 'What percentage of interested leads get a proposal or quote?',
    options: [
      { label: 'Less than 25% — most fade away', score: 1 },
      { label: 'About 25-40% — I lose many before quoting', score: 2 },
      { label: 'About half — 50/50', score: 3 },
      { label: '60-75% — I get proposals out to most', score: 4 },
      { label: 'Over 75% — nearly every qualified lead gets one', score: 5 },
    ],
  },

  // Close Stage
  {
    id: 7,
    stage: 'close',
    stageLabel: 'Close',
    question: 'How often do proposals turn into paying clients?',
    options: [
      { label: 'Less than 1 in 5', score: 1 },
      { label: 'About 1 in 5 to 1 in 3', score: 2 },
      { label: 'About half — 50/50', score: 3 },
      { label: 'More than half — about 2 in 3', score: 4 },
      { label: 'More than 3 in 5 — strong close rate', score: 5 },
    ],
  },
  {
    id: 8,
    stage: 'close',
    stageLabel: 'Close',
    question: 'What happens after you send a proposal?',
    options: [
      { label: 'Wait and hope — no follow-up system', score: 1 },
      { label: 'I follow up once or twice if I remember', score: 2 },
      { label: 'I have a basic follow-up cadence', score: 3 },
      { label: 'Structured follow-up process with reminders', score: 4 },
      { label: 'Follow-up system in place with multiple touchpoints', score: 5 },
    ],
  },

  // Retention Stage
  {
    id: 9,
    stage: 'retention',
    stageLabel: 'Retention',
    question: 'Do clients come back or refer others?',
    options: [
      { label: 'Rarely — one and done', score: 1 },
      { label: 'Occasionally, but not by design', score: 2 },
      { label: 'Some repeat business and occasional referrals', score: 3 },
      { label: 'Good repeat rate and regular referrals', score: 4 },
      { label: 'All the time — referrals are my #1 source', score: 5 },
    ],
  },
  {
    id: 10,
    stage: 'retention',
    stageLabel: 'Retention',
    question: 'What\'s your process after completing a project or sale?',
    options: [
      { label: 'Nothing — on to the next one', score: 1 },
      { label: 'I send a thank-you email sometimes', score: 2 },
      { label: 'I check in once after delivery', score: 3 },
      { label: 'I ask for feedback and a review', score: 4 },
      { label: 'Check-in, referral ask, and nurture sequence', score: 5 },
    ],
  },
];

export type StageKey = Question['stage'];

export interface StageResult {
  stage: StageKey;
  label: string;
  score: number;
  color: 'red' | 'yellow' | 'green';
}

export interface QuizResult {
  stages: StageResult[];
  overall: number;
  biggestLeak: StageKey;
  biggestLeakLabel: string;
  biggestLeakFix: string;
  biggestLeakResource: string;
}

export const stageLabels: Record<StageKey, string> = {
  awareness: 'Awareness',
  interest: 'Interest',
  proposal: 'Proposal',
  close: 'Close',
  retention: 'Retention',
};

export const stageFixes: Record<StageKey, { fix: string; resource: string }> = {
  awareness: {
    fix: 'Create one new content channel this week (a LinkedIn post, a local networking event, or a referral incentive) and commit to 3 posts/week.',
    resource: 'https://www.refactoringgrowth.com/awareness-strategies',
  },
  interest: {
    fix: 'Add a clear, single CTA above the fold on your main page — "Book a free 15-min call" or "Get your custom quote" — and remove competing distractions.',
    resource: 'https://www.refactoringgrowth.com/interest-optimization',
  },
  proposal: {
    fix: 'Create a proposal template you can customize in 10 minutes — include 3 pricing tiers and a clear next-step CTA at the bottom.',
    resource: 'https://www.refactoringgrowth.com/proposal-templates',
  },
  close: {
    fix: 'Set up a 3-touch follow-up sequence: Day 1 (proposal), Day 3 (value-add article), Day 7 ("still considering?" nudge). Most deals close on touch 3+.',
    resource: 'https://www.refactoringgrowth.com/close-techniques',
  },
  retention: {
    fix: 'Start a "project wrap" ritual: send a satisfaction check-in 7 days after delivery, ask for a testimonial on day 14, and request a referral on day 30.',
    resource: 'https://www.refactoringgrowth.com/retention-playbook',
  },
};

export function calculateResults(answers: Record<number, number>): QuizResult {
  const stageScores: Record<StageKey, number[]> = {
    awareness: [],
    interest: [],
    proposal: [],
    close: [],
    retention: [],
  };

  for (const [qId, score] of Object.entries(answers)) {
    const question = questions.find(q => q.id === Number(qId));
    if (question) {
      stageScores[question.stage].push(score);
    }
  }

  const stages: StageResult[] = (Object.keys(stageScores) as StageKey[]).map(stage => {
    const scores = stageScores[stage];
    const avg = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;

    let color: 'red' | 'yellow' | 'green';
    if (avg <= 2.5) color = 'red';
    else if (avg <= 3.5) color = 'yellow';
    else color = 'green';

    return {
      stage,
      label: stageLabels[stage],
      score: Math.round(avg * 10) / 10,
      color,
    };
  });

  const overall = Math.round((stages.reduce((sum, s) => sum + s.score, 0) / stages.length) * 10) / 10;
  const biggestLeak = stages.reduce((worst, s) => (s.score < worst.score ? s : worst), stages[0]);

  return {
    stages,
    overall,
    biggestLeak: biggestLeak.stage,
    biggestLeakLabel: biggestLeak.label,
    biggestLeakFix: stageFixes[biggestLeak.stage].fix,
    biggestLeakResource: stageFixes[biggestLeak.stage].resource,
  };
}