"use client";

import { Atom, Calculator, Code2, Compass } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import { useLearning } from "@/components/providers/learning-provider";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { DEMO_PROBLEM } from "@/lib/mock/demo-problem";
import { TOPICS } from "@/lib/mock/topics";
import type { TopicId } from "@/lib/types/learning";
import { cn } from "@/lib/utils";

const TOPIC_ICONS = {
  programming: Code2,
  mathematics: Calculator,
  science: Atom,
  general: Compass,
} as const;

export function WelcomeWorkspace() {
  const { createLearningSession } = useLearning();
  const [topic, setTopic] = useState<TopicId>("programming");
  const [problem, setProblem] = useState(DEMO_PROBLEM.problem);
  const [attempted, setAttempted] = useState(DEMO_PROBLEM.attempted);

  const canStart = problem.trim().length > 8;

  const helper = useMemo(() => {
    if (topic === "programming") {
      return "The programming topic includes a built-in demonstration: a loop that skips the last item in an array.";
    }
    return "You can still start with your own question. Simulated guidance will follow the same four learning stages.";
  }, [topic]);

  function applyTopic(next: TopicId) {
    const usingDemo = problem === DEMO_PROBLEM.problem;
    setTopic(next);
    if (next === "programming" && !problem.trim()) {
      setProblem(DEMO_PROBLEM.problem);
      setAttempted(DEMO_PROBLEM.attempted);
    }
    if (next !== "programming" && usingDemo) {
      setProblem("");
      setAttempted("");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canStart) {
      return;
    }
    createLearningSession({ problem, attempted, topic });
  }

  function useDemoProblem() {
    setTopic("programming");
    setProblem(DEMO_PROBLEM.problem);
    setAttempted(DEMO_PROBLEM.attempted);
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-10 sm:px-8 sm:py-16">
      <header className="space-y-3">
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">
          Think First
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          What are you learning today?
        </h1>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
          Understand the problem. Think it through. Learn the solution.
        </p>
      </header>

      <form className="space-y-8" onSubmit={onSubmit}>
        <div className="space-y-2">
          <label htmlFor="problem" className="text-sm font-medium">
            Describe the problem
          </label>
          <Textarea
            id="problem"
            required
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            placeholder="What are you trying to figure out?"
            className="min-h-36 text-base md:text-base"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="attempted" className="text-sm font-medium">
            What have you already tried?
          </label>
          <Textarea
            id="attempted"
            value={attempted}
            onChange={(event) => setAttempted(event.target.value)}
            placeholder="Steps, guesses, formulas, or code you have already tested."
            className="min-h-28 text-base md:text-base"
          />
        </div>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">Suggested learning topics</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {TOPICS.map((item) => {
              const Icon = TOPIC_ICONS[item.id];
              const selected = topic === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => applyTopic(item.id)}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left transition-colors outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50",
                    selected
                      ? "border-indigo-300 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/40"
                      : "border-border bg-card",
                  )}
                >
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <Icon className="size-4 text-indigo-600 dark:text-indigo-300" />
                    {item.label}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-sm text-muted-foreground">{helper}</p>
          <Button type="button" variant="ghost" className="h-8 px-2" onClick={useDemoProblem}>
            Load the programming demonstration
          </Button>
        </fieldset>

        <Button
          type="submit"
          size="lg"
          className="h-10 bg-indigo-600 px-4 text-white hover:bg-indigo-600/90"
          disabled={!canStart}
        >
          Start a learning session
        </Button>
      </form>
    </main>
  );
}
