"use client";

import { BookOpenText, Lightbulb, ListChecks, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { SupportAction } from "@/lib/types/learning";

const ACTIONS: {
  id: SupportAction;
  label: string;
  description: string;
  icon: typeof Lightbulb;
}[] = [
  {
    id: "hint",
    label: "Request a hint",
    description: "A small nudge, not the answer.",
    icon: Lightbulb,
  },
  {
    id: "concept",
    label: "Conceptual explanation",
    description: "The idea behind the problem.",
    icon: BookOpenText,
  },
  {
    id: "example",
    label: "Worked example",
    description: "A smaller case to reason through.",
    icon: Sparkles,
  },
  {
    id: "solution",
    label: "Review full solution",
    description: "Available if you need it.",
    icon: ListChecks,
  },
];

export function SupportActions({
  disabled,
  onSelect,
}: {
  disabled: boolean;
  onSelect: (action: SupportAction) => void;
}) {
  return (
    <section aria-label="Learning support" className="grid gap-2 sm:grid-cols-2">
      {ACTIONS.map((action) => {
        const Icon = action.icon;
        return (
          <Button
            key={action.id}
            type="button"
            variant="outline"
            disabled={disabled}
            className="h-auto items-start justify-start gap-3 px-3 py-3 text-left whitespace-normal"
            onClick={() => onSelect(action.id)}
          >
            <Icon className="mt-0.5 size-4 text-indigo-600 dark:text-indigo-300" />
            <span>
              <span className="block text-sm font-medium">{action.label}</span>
              <span className="block text-xs font-normal text-muted-foreground">
                {action.description}
              </span>
            </span>
          </Button>
        );
      })}
    </section>
  );
}
