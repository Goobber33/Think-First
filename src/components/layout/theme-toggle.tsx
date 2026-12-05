"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export function ThemeToggle({ collapsed = false }: { collapsed?: boolean }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return <div className="h-8 w-full rounded-lg bg-sidebar-accent/70" aria-hidden />;
  }

  if (collapsed) {
    const current = OPTIONS.find((option) => option.value === theme) ?? OPTIONS[2];
    const next =
      OPTIONS[(OPTIONS.findIndex((option) => option.value === current.value) + 1) % OPTIONS.length];
    const Icon = current.icon;

    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="w-full"
            aria-label={`Theme: ${current.label}. Switch to ${next.label}.`}
            onClick={() => setTheme(next.value)}
          >
            <Icon />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Theme: {current.label}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="grid grid-cols-3 gap-1 rounded-lg border border-sidebar-border p-1"
    >
      {OPTIONS.map((option) => {
        const Icon = option.icon;
        const selected = theme === option.value;
        return (
          <Button
            key={option.value}
            type="button"
            variant="ghost"
            size="sm"
            aria-pressed={selected}
            className={cn(
              "h-7 gap-1 px-1.5 text-xs",
              selected && "bg-sidebar-accent text-sidebar-accent-foreground",
            )}
            onClick={() => setTheme(option.value)}
          >
            <Icon className="size-3.5" />
            <span>{option.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
