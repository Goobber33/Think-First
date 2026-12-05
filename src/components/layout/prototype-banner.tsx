import { Info } from "lucide-react";

export function PrototypeBanner() {
  return (
    <div
      role="status"
      className="flex items-start gap-2 border-b border-border bg-indigo-50 px-4 py-2.5 text-sm text-indigo-950 dark:bg-indigo-950/40 dark:text-indigo-50"
    >
      <Info className="mt-0.5 size-4 shrink-0 text-indigo-600 dark:text-indigo-300" aria-hidden />
      <p>
        <span className="font-medium">Interactive educational prototype.</span>{" "}
        Think First uses predefined responses and local state. There is no live AI
        model, account system, or database in this version.
      </p>
    </div>
  );
}
