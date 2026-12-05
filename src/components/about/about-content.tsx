import { STAGE_COPY } from "@/lib/stages";
import { LEARNING_STAGES } from "@/lib/types/learning";

export function AboutContent() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-8 sm:py-16">
      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">About</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
        About Think First
      </h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        Think First is an AI learning assistant designed to help college students
        solve problems independently rather than relying on AI to provide complete
        answers. Students explain their reasoning, work through problems, and
        understand concepts before they review a complete solution.
      </p>

      <section className="mt-10 space-y-4">
        <h2 className="font-heading text-lg font-semibold">Four learning stages</h2>
        <ol className="space-y-3">
          {LEARNING_STAGES.map((stage) => (
            <li key={stage} className="rounded-xl border border-border p-4">
              <p className="text-sm font-medium">
                {STAGE_COPY[stage].step}. {STAGE_COPY[stage].title}
              </p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {STAGE_COPY[stage].summary}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10 space-y-3 text-sm leading-6 text-muted-foreground">
        <h2 className="font-heading text-lg font-semibold text-foreground">
          Academic prototype
        </h2>
        <p>
          This application is an interactive educational prototype for a university
          project on AI, education, and independent critical thinking. Responses are
          simulated with predefined content and stored only in local browser state.
          No AI API, authentication system, or database is connected.
        </p>
        <p>
          The included programming demonstration involves a loop that skips the final
          item in an array — a common off-by-one mistake — so the four-stage
          experience can be reviewed without a live model.
        </p>
      </section>
    </main>
  );
}
