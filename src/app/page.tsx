"use client";

import { useLearning } from "@/components/providers/learning-provider";
import { SessionWorkspace } from "@/components/workspace/session-workspace";
import { WelcomeWorkspace } from "@/components/workspace/welcome-workspace";

export default function HomePage() {
  const { selectedSession } = useLearning();

  if (selectedSession) {
    return <SessionWorkspace key={selectedSession.id} session={selectedSession} />;
  }

  return <WelcomeWorkspace />;
}
