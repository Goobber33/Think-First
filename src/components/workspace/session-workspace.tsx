"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { useLearning } from "@/components/providers/learning-provider";
import { MessageThread } from "@/components/workspace/message-thread";
import { StageIndicator } from "@/components/workspace/stage-indicator";
import { SupportActions } from "@/components/workspace/support-actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { nextStage, STAGE_COPY } from "@/lib/stages";
import type { LearningSession } from "@/lib/types/learning";

const PLACEHOLDERS = {
  understand: "Explain the problem in your own words, including what you expected to happen.",
  explore: "Share what you are noticing, or try a small example before asking for more help.",
  explain: "Describe your reasoning and proposed solution.",
  review: "Write a short reflection on what you learned and what you will check next time.",
} as const;

export function SessionWorkspace({ session }: { session: LearningSession }) {
  const {
    sendMessage,
    requestSupport,
    continueToNextStage,
    saveReflection,
    isThinking,
  } = useLearning();
  const [draft, setDraft] = useState("");
  const [reflection, setReflection] = useState(session.reflection);
  const bottomRef = useRef<HTMLDivElement>(null);
  const upcoming = nextStage(session.stage);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [session.messages.length, isThinking]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) {
      return;
    }
    setDraft("");
    if (session.stage === "review") {
      saveReflection(value);
    }
    await sendMessage(value);
  }

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-border px-4 py-5 sm:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-5">
          <div>
            <p className="text-sm text-muted-foreground">
              {session.isDemo ? "Programming demonstration" : "Learning session"}
            </p>
            <h1 className="mt-1 font-heading text-2xl font-semibold tracking-tight text-balance">
              {session.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              {STAGE_COPY[session.stage].summary}
            </p>
          </div>
          <StageIndicator stage={session.stage} />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <section className="rounded-xl border border-border bg-muted/30 p-4 text-sm">
            <h2 className="font-medium">Your problem</h2>
            <p className="mt-2 whitespace-pre-wrap leading-6 text-muted-foreground">
              {session.problem}
            </p>
            {session.attempted ? (
              <>
                <h3 className="mt-4 font-medium">What you already tried</h3>
                <p className="mt-2 whitespace-pre-wrap leading-6 text-muted-foreground">
                  {session.attempted}
                </p>
              </>
            ) : null}
          </section>

          <MessageThread messages={session.messages} isThinking={isThinking} />

          <SupportActions disabled={isThinking} onSelect={requestSupport} />

          {session.stage === "review" ? (
            <form
              className="space-y-2"
              onSubmit={(event) => {
                event.preventDefault();
                saveReflection(reflection);
              }}
            >
              <label htmlFor="reflection" className="text-sm font-medium">
                Reflection
              </label>
              <Textarea
                id="reflection"
                value={reflection}
                onChange={(event) => setReflection(event.target.value)}
                placeholder="What changed in your understanding?"
                className="min-h-24"
              />
              <Button type="submit" variant="outline">
                Save reflection
              </Button>
            </form>
          ) : null}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t border-border bg-background px-4 py-4 sm:px-8">
        <form className="mx-auto flex max-w-4xl flex-col gap-3" onSubmit={onSubmit}>
          <label htmlFor="composer" className="sr-only">
            Continue the learning session
          </label>
          <Textarea
            id="composer"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={PLACEHOLDERS[session.stage]}
            className="min-h-24"
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">Press Ctrl + Enter to send</p>
            <div className="flex flex-wrap gap-2">
              {upcoming ? (
                <Button
                  type="button"
                  variant="outline"
                  disabled={isThinking}
                  onClick={() => {
                    void continueToNextStage();
                  }}
                >
                  Continue to {STAGE_COPY[upcoming].title}
                  <ArrowRight data-icon="inline-end" />
                </Button>
              ) : null}
              <Button
                type="submit"
                disabled={isThinking || !draft.trim()}
                className="bg-indigo-600 text-white hover:bg-indigo-600/90"
              >
                Send
              </Button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
