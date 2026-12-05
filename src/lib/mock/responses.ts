import { DEMO_PROBLEM } from "@/lib/mock/demo-problem";
import type { LearningStage, SupportAction } from "@/lib/types/learning";

export function openingMessage(isDemo: boolean, attempted: string): string {
  if (isDemo) {
    return `Let's slow down and make sure we understand the problem before changing any code.

You want a loop to visit every item in an array, but the last value never prints. You already tried using \`i < items.length - 1\` because indexes start at 0.

That instinct is useful — indexes do start at 0 — but it may not lead to the bound you need.

A few questions to start:
- If the array is \`["a", "b", "c"]\`, which indexes should the loop visit?
- What is the last index in terms of \`items.length\`?
- When \`i\` is compared with \`items.length - 1\`, does the loop body still run for that last index?

Reply with how you currently think the loop is supposed to work.`;
  }

  const attemptNote = attempted.trim()
    ? `You already noted this attempt:\n\n> ${attempted.trim()}`
    : "You have not recorded an attempt yet. That is fine — we can still start by stating the goal clearly.";

  return `Let's begin by understanding the problem rather than rushing to a complete answer.

${attemptNote}

In your own words:
- What are you trying to accomplish?
- What did you expect to happen?
- What actually happened instead?
- Which part still feels unclear?`;
}

export function stageIntro(stage: LearningStage, isDemo: boolean): string {
  if (stage === "explore") {
    return isDemo
      ? `Good. Now we'll explore the idea without revealing a full fix yet.

A loop condition decides which values of \`i\` are allowed into the loop body. The off-by-one pattern you ran into is common: people adjust the bound because indexes start at 0, then accidentally exclude the last valid index.

Try this: write down the values of \`i\` for an array of length 3 using your current condition. Then say whether the last item is included.

If you want more support, you can request a hint, a conceptual explanation, or a worked example. The full solution is available, but try to reason first.`
      : `We'll stay in exploration mode: I can offer guidance, but I will not jump to a finished answer unless you ask for it.

What is the key idea behind this problem? Name the concept you think matters most, then say how it connects to the difficulty you described.

You can request a hint, a conceptual explanation, a worked example, or the full solution at any time.`;
  }

  if (stage === "explain") {
    return isDemo
      ? `Your turn to explain.

Without looking up a finished snippet, describe:
1. Why the last item was skipped.
2. What the loop condition should compare \`i\` against.
3. How you would check that the last index is included.

A short, clear explanation is more useful here than perfect code.`
      : `Explain your reasoning as if you were teaching a classmate.

What is your proposed approach, why should it work, and how would you check it? If you are still unsure, say exactly where the uncertainty is.`;
  }

  return isDemo
    ? `Here is a complete solution you can review, then reflect on.

The loop skipped the last item because the condition \`i < items.length - 1\` stops before the final valid index. For an array of length 3, valid indexes are 0, 1, and 2. \`length - 1\` is 2, and \`i < 2\` only allows 0 and 1.

A corrected loop includes every index from 0 through length - 1:

\`\`\`js
${DEMO_PROBLEM.correctedCode}
\`\`\`

Why this works: \`i\` starts at 0, increases by 1, and continues while \`i\` is still less than the number of items. The last time the body runs, \`i\` is \`items.length - 1\` — the final item.

Before you leave this session, write one sentence about what you will check the next time a loop "almost" works.`
    : `Review a complete solution only after you have a draft of your own thinking.

A strong solution usually does three things: it restates the goal, names the concept that was missing, and shows a check you can reuse later.

Write a short reflection: What did you believe at the start, what changed, and what will you try first next time?`;
}

export function feedbackForStudent(
  stage: LearningStage,
  text: string,
  isDemo: boolean,
): string {
  const value = text.toLowerCase();

  if (isDemo) {
    const mentionsBound =
      /length\s*-\s*1|last index|off-?by-?one|i\s*<\s*items\.length(?!\s*-)/.test(
        value,
      );
    const mentionsZero = /start(s)? at 0|zero-?based|index 0/.test(value);

    if (stage === "understand") {
      if (mentionsZero) {
        return `Yes — arrays are zero-based, so the first item is at index 0. Keep that, and separate it from the stopping condition.

The starting index and the stopping bound answer different questions. You already have a solid answer for where counting begins. Next: if there are n items, what is the last index, and should the loop body still run when \`i\` equals that index?`;
      }
      return `Useful start. Restate the expected behavior in index terms: for n items, the loop should visit 0 through n - 1.

Then look at your condition again. Does \`i < items.length - 1\` still allow \`i\` to equal the last index, or does it stop one step early?`;
    }

    if (stage === "explore") {
      if (mentionsBound) {
        return `You're close to the key distinction.

\`items.length\` is a count. \`items.length - 1\` is the last index. The comparison operator decides whether that last index is included.

If you want every item, the loop needs to run while \`i\` is still a valid index. What condition includes 0, 1, and 2 for an array of length 3?`;
      }
      return `Try a tiny example before changing the code. For \`["a", "b", "c"]\`, list each value of \`i\` your loop actually uses.

If 2 never appears, the last item never prints — not because arrays start at 0, but because the bound excluded the last valid index.`;
    }

    if (stage === "explain") {
      if (mentionsBound) {
        return `That explanation is on the right track. You identified an off-by-one error in the stopping condition rather than a problem with zero-based indexing itself.

To lock it in: say how you would verify the fix with a 1-item array and a 3-item array. If both print every value, your reasoning holds.`;
      }
      return `Push the explanation one step further. Avoid "I should change the loop" unless you can say which part of the loop and why.

Name the last index, name the current bound, and name the condition that would include that last index.`;
    }

    return `If your reflection mentions checking the last index against \`length\`, you have the transferable habit this problem was meant to build: inspect bounds with a small example before rewriting the whole loop.`;
  }

  if (stage === "understand") {
    return `That helps. Let's turn it into a precise problem statement.

Goal: …
Expected result: …
Actual result: …
Stuck point: …

Fill those in as tightly as you can. A clear statement often reveals which concept to inspect next.`;
  }

  if (stage === "explore") {
    return `Keep going, but stay with the idea rather than the finished answer.

Which concept, rule, or definition would have to be true for your current approach to work? If that rule is shaky, that is the part to examine — not the entire problem at once.`;
  }

  if (stage === "explain") {
    return `Explain the "why" as well as the "what."

If a classmate asked "why should this work?", what cause-and-effect would you give? Then mention one way the idea could fail, so you know what to check.`;
  }

  return `Capture the learning, not just the answer. A useful reflection names the misconception, the better rule, and a cue you can remember on a similar problem.`;
}

export function supportResponse(
  action: SupportAction,
  isDemo: boolean,
  hintCount: number,
): string {
  if (!isDemo) {
    if (action === "hint") {
      return hintCount === 0
        ? "Hint: ignore the full solution for a moment. Identify the smallest piece of the problem that, if understood, would make the rest easier."
        : "Next hint: compare what your approach assumes with what the problem actually requires. The mismatch is usually in a definition, a bound, a unit, or a hidden case.";
    }
    if (action === "concept") {
      return "Concept: most difficult problems are not missing a trick; they are missing a precise definition. Write the relevant definition or rule in one sentence, then check your work against that sentence only.";
    }
    if (action === "example") {
      return "Worked example pattern: take a version of the problem so small you can solve it by hand. Write the expected result, apply your method, and note the first place the two diverge.";
    }
    return "Full-solution pattern: restate the goal, name the concept that was missing, show the corrected approach, and add a quick check. Use this as a review, then write a reflection in your own words so the answer does not replace the learning.";
  }

  if (action === "hint") {
    return hintCount === 0
      ? "Hint: your starting index can still be 0. The issue is more likely the stopping condition than the fact that arrays begin at 0."
      : "Next hint: for length n, valid indexes are 0 through n - 1. Ask whether `i < n - 1` ever lets `i` become n - 1.";
  }

  if (action === "concept") {
    return `Concept: off-by-one errors.

Zero-based indexing means the first item is at index 0. It does not mean you should subtract 1 from the length in every comparison.

- \`items.length\` is how many items exist.
- \`items.length - 1\` is the last valid index.
- \`i < items.length\` is true for every valid index.
- \`i < items.length - 1\` is true for every valid index except the last one.

The operator and the bound together decide whether the final item is included.`;
  }

  if (action === "example") {
    return `Worked example with \`items = ["read", "think", "solve"]\`.

Your loop:
\`i < items.length - 1\` → \`i < 2\`

| i | condition | item printed |
| --- | --- | --- |
| 0 | 0 < 2, true | "read" |
| 1 | 1 < 2, true | "think" |
| 2 | 2 < 2, false | skipped |

The last item never enters the loop body. A condition that keeps running while \`i < 3\` would include index 2.`;
  }

  return `Full solution

The loop skipped the final item because it stopped at \`items.length - 1\` with a strict less-than comparison. That bound never lets \`i\` become the last index.

Corrected code:

\`\`\`js
${DEMO_PROBLEM.correctedCode}
\`\`\`

Why it works:
- \`i\` starts at 0, which is the first item.
- The body runs for every index while \`i < items.length\`.
- The final value of \`i\` is \`items.length - 1\`, which is the last item.

A quick check: an array of one item should print that item once. If your old bound was \`length - 1\`, a 1-item array would print nothing.

You can still write a reflection so this stays a learning session rather than an answer lookup.`;
}
