import type { LearningStage } from "@/lib/types/learning";
import { LEARNING_STAGES } from "@/lib/types/learning";

export const STAGE_COPY: Record<
  LearningStage,
  { step: number; title: string; summary: string }
> = {
  understand: {
    step: 1,
    title: "Understand the problem",
    summary: "Clarify what is going wrong and what you have already tried.",
  },
  explore: {
    step: 2,
    title: "Explore and receive guidance",
    summary: "Use hints and concepts to think further without jumping to the answer.",
  },
  explain: {
    step: 3,
    title: "Explain your reasoning",
    summary: "Describe your thought process and a proposed solution in your own words.",
  },
  review: {
    step: 4,
    title: "Review and reflect",
    summary: "Compare a complete solution, understand why it works, and capture what you learned.",
  },
};

export function stageIndex(stage: LearningStage): number {
  return LEARNING_STAGES.indexOf(stage);
}

export function nextStage(stage: LearningStage): LearningStage | null {
  const index = stageIndex(stage);
  return index < LEARNING_STAGES.length - 1 ? LEARNING_STAGES[index + 1] : null;
}

export function previousStage(stage: LearningStage): LearningStage | null {
  const index = stageIndex(stage);
  return index > 0 ? LEARNING_STAGES[index - 1] : null;
}
