export function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `tf-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function titleFromProblem(problem: string): string {
  const compact = problem.trim().replace(/\s+/g, " ");
  if (!compact) {
    return "Untitled session";
  }
  return compact.length > 56 ? `${compact.slice(0, 53)}…` : compact;
}
