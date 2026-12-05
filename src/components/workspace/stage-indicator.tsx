import { STAGE_COPY, stageIndex } from "@/lib/stages";
import { LEARNING_STAGES, type LearningStage } from "@/lib/types/learning";
import { cn } from "@/lib/utils";

export function StageIndicator({ stage }: { stage: LearningStage }) {
  const current = stageIndex(stage);

  return (
    <ol className="grid gap-2 sm:grid-cols-4" aria-label="Learning stages">
      {LEARNING_STAGES.map((item, index) => {
        const copy = STAGE_COPY[item];
        const state = index < current ? "complete" : index === current ? "current" : "upcoming";
        return (
          <li
            key={item}
            aria-current={state === "current" ? "step" : undefined}
            className={cn(
              "rounded-xl border px-3 py-2.5 transition-colors",
              state === "current" && "border-indigo-300 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/40",
              state === "complete" && "border-border bg-muted/40",
              state === "upcoming" && "border-dashed border-border bg-background",
            )}
          >
            <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Stage {copy.step}
            </p>
            <p className="mt-1 text-sm font-medium">{copy.title}</p>
          </li>
        );
      })}
    </ol>
  );
}
