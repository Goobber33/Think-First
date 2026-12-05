import type { ReactNode } from "react";

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-${index}`}
          className="rounded-md bg-muted px-1 py-0.5 font-mono text-[0.85em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={`${keyPrefix}-${index}`}>{part}</span>;
  });
}

export function MarkdownLite({ content }: { content: string }) {
  const nodes: ReactNode[] = [];
  const chunks = content.split("```");

  chunks.forEach((chunk, index) => {
    const isCode = index % 2 === 1;
    if (isCode) {
      const newline = chunk.indexOf("\n");
      const code = newline === -1 ? chunk : chunk.slice(newline + 1);
      nodes.push(
        <pre
          key={`code-${index}`}
          className="my-3 overflow-x-auto rounded-lg border border-border bg-muted/60 p-3 font-mono text-xs leading-6"
        >
          <code>{code.replace(/\n$/, "")}</code>
        </pre>,
      );
      return;
    }

    const lines = chunk.split("\n");
    lines.forEach((line, lineIndex) => {
      if (!line.trim()) {
        nodes.push(<div key={`gap-${index}-${lineIndex}`} className="h-2" />);
        return;
      }
      if (line.startsWith("|")) {
        nodes.push(
          <p
            key={`row-${index}-${lineIndex}`}
            className="font-mono text-xs leading-6 text-muted-foreground"
          >
            {line.replaceAll("|", " · ").trim()}
          </p>,
        );
        return;
      }
      if (line.startsWith("- ")) {
        nodes.push(
          <p key={`li-${index}-${lineIndex}`} className="pl-4 text-sm leading-6">
            • {renderInline(line.slice(2), `${index}-${lineIndex}`)}
          </p>,
        );
        return;
      }
      nodes.push(
        <p key={`p-${index}-${lineIndex}`} className="text-sm leading-6">
          {renderInline(line, `${index}-${lineIndex}`)}
        </p>,
      );
    });
  });

  return <div>{nodes}</div>;
}
