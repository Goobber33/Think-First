"use client";

import { MarkdownLite } from "@/components/workspace/markdown-lite";
import type { LearningMessage } from "@/lib/types/learning";
import { cn } from "@/lib/utils";

export function MessageThread({
  messages,
  isThinking,
}: {
  messages: LearningMessage[];
  isThinking: boolean;
}) {
  return (
    <div className="space-y-4" aria-live="polite">
      {messages.map((message) => {
        const fromStudent = message.role === "student";
        return (
          <article
            key={message.id}
            className={cn(
              "max-w-3xl rounded-2xl px-4 py-3",
              fromStudent
                ? "ml-auto bg-indigo-600 text-white"
                : "border border-border bg-card",
            )}
          >
            <p
              className={cn(
                "mb-1.5 text-xs font-medium",
                fromStudent ? "text-indigo-100" : "text-muted-foreground",
              )}
            >
              {fromStudent ? "You" : "Think First"}
              {message.kind !== "feedback" && message.kind !== "prompt" ? ` · ${message.kind}` : ""}
            </p>
            <div className={cn(fromStudent && "[&_code]:bg-indigo-500/40")}>
              <MarkdownLite content={message.content} />
            </div>
          </article>
        );
      })}
      {isThinking ? (
        <p className="text-sm text-muted-foreground">
          Preparing a simulated response…
        </p>
      ) : null}
    </div>
  );
}
