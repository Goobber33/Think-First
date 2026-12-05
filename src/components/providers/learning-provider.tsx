"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  addStudentMessage,
  advanceStage,
  applySupport,
  createSession,
  setReflection,
} from "@/lib/learning-engine";
import { SEED_SESSIONS } from "@/lib/mock/seed-sessions";
import type {
  LearningSession,
  SupportAction,
  TopicId,
} from "@/lib/types/learning";

type LearningContextValue = {
  sessions: LearningSession[];
  selectedSessionId: string | null;
  selectedSession: LearningSession | null;
  sidebarCollapsed: boolean;
  isThinking: boolean;
  setSidebarCollapsed: (value: boolean) => void;
  selectSession: (id: string) => void;
  startNewSession: () => void;
  createLearningSession: (input: {
    problem: string;
    attempted: string;
    topic: TopicId;
  }) => void;
  sendMessage: (text: string) => Promise<void>;
  requestSupport: (action: SupportAction) => Promise<void>;
  continueToNextStage: () => Promise<void>;
  saveReflection: (text: string) => void;
};

const LearningContext = createContext<LearningContextValue | null>(null);

function sortSessions(sessions: LearningSession[]): LearningSession[] {
  return [...sessions].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

function replaceSession(
  sessions: LearningSession[],
  next: LearningSession,
): LearningSession[] {
  return sortSessions(sessions.map((session) => (session.id === next.id ? next : session)));
}

function wait(ms = 520): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function LearningProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [sessions, setSessions] = useState<LearningSession[]>(SEED_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  const selectedSession = useMemo(
    () => sessions.find((session) => session.id === selectedSessionId) ?? null,
    [sessions, selectedSessionId],
  );

  const selectSession = useCallback(
    (id: string) => {
      setSelectedSessionId(id);
      router.push("/");
    },
    [router],
  );

  const startNewSession = useCallback(() => {
    setSelectedSessionId(null);
    router.push("/");
  }, [router]);

  const createLearningSession = useCallback(
    (input: { problem: string; attempted: string; topic: TopicId }) => {
      const session = createSession(input);
      setSessions((current) => sortSessions([session, ...current]));
      setSelectedSessionId(session.id);
      router.push("/");
    },
    [router],
  );

  const sendMessage = useCallback(
    async (text: string) => {
      if (!selectedSessionId || !text.trim()) {
        return;
      }
      setIsThinking(true);
      await wait();
      setSessions((current) => {
        const active = current.find((session) => session.id === selectedSessionId);
        if (!active) {
          return current;
        }
        return replaceSession(current, addStudentMessage(active, text));
      });
      setIsThinking(false);
    },
    [selectedSessionId],
  );

  const requestSupport = useCallback(
    async (action: SupportAction) => {
      if (!selectedSessionId) {
        return;
      }
      setIsThinking(true);
      await wait(action === "solution" ? 680 : 480);
      setSessions((current) => {
        const active = current.find((session) => session.id === selectedSessionId);
        if (!active) {
          return current;
        }
        return replaceSession(current, applySupport(active, action));
      });
      setIsThinking(false);
    },
    [selectedSessionId],
  );

  const continueToNextStage = useCallback(async () => {
    if (!selectedSessionId) {
      return;
    }
    setIsThinking(true);
    await wait(420);
    setSessions((current) => {
      const active = current.find((session) => session.id === selectedSessionId);
      if (!active) {
        return current;
      }
      return replaceSession(current, advanceStage(active));
    });
    setIsThinking(false);
  }, [selectedSessionId]);

  const saveReflection = useCallback(
    (text: string) => {
      if (!selectedSessionId) {
        return;
      }
      setSessions((current) => {
        const active = current.find((session) => session.id === selectedSessionId);
        if (!active) {
          return current;
        }
        return replaceSession(current, setReflection(active, text));
      });
    },
    [selectedSessionId],
  );

  const value = useMemo(
    () => ({
      sessions,
      selectedSessionId,
      selectedSession,
      sidebarCollapsed,
      isThinking,
      setSidebarCollapsed,
      selectSession,
      startNewSession,
      createLearningSession,
      sendMessage,
      requestSupport,
      continueToNextStage,
      saveReflection,
    }),
    [
      sessions,
      selectedSessionId,
      selectedSession,
      sidebarCollapsed,
      isThinking,
      selectSession,
      startNewSession,
      createLearningSession,
      sendMessage,
      requestSupport,
      continueToNextStage,
      saveReflection,
    ],
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning(): LearningContextValue {
  const value = useContext(LearningContext);
  if (!value) {
    throw new Error("useLearning must be used within LearningProvider");
  }
  return value;
}
