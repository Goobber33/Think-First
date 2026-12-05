import { createId, nowIso, titleFromProblem } from "@/lib/id";
import { looksLikeOffByOneProblem } from "@/lib/mock/demo-problem";
import {
  feedbackForStudent,
  openingMessage,
  stageIntro,
  supportResponse,
} from "@/lib/mock/responses";
import { nextStage } from "@/lib/stages";
import type {
  LearningMessage,
  LearningSession,
  LearningStage,
  MessageKind,
  SupportAction,
  TopicId,
} from "@/lib/types/learning";

function message(
  session: Pick<LearningSession, "stage">,
  role: LearningMessage["role"],
  content: string,
  kind: MessageKind,
  stage = session.stage,
): LearningMessage {
  return {
    id: createId(),
    role,
    content,
    stage,
    kind,
    createdAt: nowIso(),
  };
}

export function shouldUseDemo(topic: TopicId, problem: string): boolean {
  return topic === "programming" || looksLikeOffByOneProblem(problem);
}

export function createSession(input: {
  problem: string;
  attempted: string;
  topic: TopicId;
}): LearningSession {
  const timestamp = nowIso();
  const isDemo = shouldUseDemo(input.topic, input.problem);
  const session: LearningSession = {
    id: createId(),
    title: titleFromProblem(input.problem),
    topic: input.topic,
    problem: input.problem.trim(),
    attempted: input.attempted.trim(),
    stage: "understand",
    createdAt: timestamp,
    updatedAt: timestamp,
    reflection: "",
    isDemo,
    supportUsage: {
      hints: 0,
      concept: false,
      example: false,
      solution: false,
    },
    messages: [],
  };

  session.messages.push(
    message(
      session,
      "assistant",
      openingMessage(isDemo, session.attempted),
      "prompt",
    ),
  );

  return session;
}

export function addStudentMessage(
  session: LearningSession,
  text: string,
): LearningSession {
  const student = message(session, "student", text.trim(), "feedback");
  const assistant = message(
    session,
    "assistant",
    feedbackForStudent(session.stage, text, session.isDemo),
    "guidance",
  );

  return {
    ...session,
    updatedAt: nowIso(),
    messages: [...session.messages, student, assistant],
  };
}

export function advanceStage(session: LearningSession): LearningSession {
  const upcoming = nextStage(session.stage);
  if (!upcoming) {
    return session;
  }

  const moved: LearningSession = {
    ...session,
    stage: upcoming,
    updatedAt: nowIso(),
  };

  return {
    ...moved,
    messages: [
      ...moved.messages,
      message(moved, "assistant", stageIntro(upcoming, moved.isDemo), introKind(upcoming)),
    ],
  };
}

export function applySupport(
  session: LearningSession,
  action: SupportAction,
): LearningSession {
  const supportUsage = { ...session.supportUsage };
  if (action === "hint") {
    supportUsage.hints += 1;
  } else {
    supportUsage[action] = true;
  }

  const next: LearningSession = {
    ...session,
    supportUsage,
    updatedAt: nowIso(),
  };

  const kind: MessageKind = action;
  const assistant = message(
    next,
    "assistant",
    supportResponse(action, next.isDemo, Math.max(0, supportUsage.hints - 1)),
    kind,
  );

  return {
    ...next,
    messages: [...next.messages, assistant],
  };
}

export function setReflection(
  session: LearningSession,
  reflection: string,
): LearningSession {
  return {
    ...session,
    reflection,
    updatedAt: nowIso(),
  };
}

function introKind(stage: LearningStage): MessageKind {
  if (stage === "review") {
    return "solution";
  }
  if (stage === "explain") {
    return "prompt";
  }
  return "guidance";
}
