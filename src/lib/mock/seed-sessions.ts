import { DEMO_PROBLEM } from "@/lib/mock/demo-problem";
import { openingMessage } from "@/lib/mock/responses";
import type { LearningSession } from "@/lib/types/learning";

const createdAt = "2026-11-20T15:00:00.000Z";

export const SEED_SESSIONS: LearningSession[] = [
  {
    id: "seed-off-by-one",
    title: DEMO_PROBLEM.title,
    topic: "programming",
    problem: DEMO_PROBLEM.problem,
    attempted: DEMO_PROBLEM.attempted,
    stage: "understand",
    createdAt,
    updatedAt: createdAt,
    reflection: "",
    isDemo: true,
    supportUsage: {
      hints: 0,
      concept: false,
      example: false,
      solution: false,
    },
    messages: [
      {
        id: "seed-off-by-one-open",
        role: "assistant",
        content: openingMessage(true, DEMO_PROBLEM.attempted),
        stage: "understand",
        kind: "prompt",
        createdAt,
      },
    ],
  },
  {
    id: "seed-math-review",
    title: "Why does cancelling terms fail here?",
    topic: "mathematics",
    problem:
      "I tried to simplify (x^2 + 2x) / x by cancelling x from every term and got x + 2x, which cannot be right.",
    attempted: "I crossed out x in the numerator and denominator because they appeared in both.",
    stage: "review",
    createdAt: "2026-11-18T18:30:00.000Z",
    updatedAt: "2026-11-18T19:02:00.000Z",
    reflection:
      "I learned that I can factor and cancel a common factor, but I cannot delete a variable from only some terms in a sum.",
    isDemo: false,
    supportUsage: {
      hints: 1,
      concept: true,
      example: false,
      solution: true,
    },
    messages: [
      {
        id: "seed-math-1",
        role: "assistant",
        content:
          "Let's understand the problem first. You wanted to simplify a rational expression and cancelled x from only part of the numerator. What did you expect the simplified form to be?",
        stage: "understand",
        kind: "prompt",
        createdAt: "2026-11-18T18:30:00.000Z",
      },
      {
        id: "seed-math-2",
        role: "student",
        content: "I thought (x^2 + 2x) / x would become x + 2 after cancelling.",
        stage: "understand",
        kind: "feedback",
        createdAt: "2026-11-18T18:34:00.000Z",
      },
      {
        id: "seed-math-3",
        role: "assistant",
        content:
          "Review: factor the numerator first, (x(x + 2)) / x, then cancel the common factor x for x ≠ 0. The simplified form is x + 2, but only after factoring — not after deleting x from one term at a time.",
        stage: "review",
        kind: "solution",
        createdAt: "2026-11-18T19:00:00.000Z",
      },
    ],
  },
];
