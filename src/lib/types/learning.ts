export const LEARNING_STAGES = [
  "understand",
  "explore",
  "explain",
  "review",
] as const;

export type LearningStage = (typeof LEARNING_STAGES)[number];

export type TopicId = "programming" | "mathematics" | "science" | "general";

export type SupportAction = "hint" | "concept" | "example" | "solution";

export type MessageRole = "assistant" | "student";

export type MessageKind =
  | "prompt"
  | "guidance"
  | "hint"
  | "concept"
  | "example"
  | "solution"
  | "feedback"
  | "reflection";

export type LearningMessage = {
  id: string;
  role: MessageRole;
  content: string;
  stage: LearningStage;
  kind: MessageKind;
  createdAt: string;
};

export type SupportUsage = {
  hints: number;
  concept: boolean;
  example: boolean;
  solution: boolean;
};

export type LearningSession = {
  id: string;
  title: string;
  topic: TopicId;
  problem: string;
  attempted: string;
  stage: LearningStage;
  messages: LearningMessage[];
  createdAt: string;
  updatedAt: string;
  reflection: string;
  supportUsage: SupportUsage;
  isDemo: boolean;
};

export type Topic = {
  id: TopicId;
  label: string;
  description: string;
};
