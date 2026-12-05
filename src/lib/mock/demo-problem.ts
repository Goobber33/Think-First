export const DEMO_PROBLEM = {
  title: "Loop skips the last array item",
  problem:
    "I wrote a JavaScript loop to print every value in an array, but it always skips the final item. I expected all of the values to appear.",
  attempted:
    "I used a for loop with i < items.length - 1 because I know arrays start at index 0. Here is my code:\n\nfor (let i = 0; i < items.length - 1; i++) {\n  console.log(items[i]);\n}",
  buggyCode: `const items = ["read the prompt", "try a solution", "check the last item"];

for (let i = 0; i < items.length - 1; i++) {
  console.log(items[i]);
}`,
  correctedCode: `const items = ["read the prompt", "try a solution", "check the last item"];

for (let i = 0; i < items.length; i++) {
  console.log(items[i]);
}`,
};

export function looksLikeOffByOneProblem(text: string): boolean {
  const value = text.toLowerCase();
  const mentionsLoop = /loop|for\s*\(|while\s*\(/.test(value);
  const mentionsArray = /array|items|list|index/.test(value);
  const mentionsSkip = /skip|last|final|length\s*-\s*1|off-?by-?one/.test(value);
  return mentionsLoop && (mentionsArray || mentionsSkip);
}
