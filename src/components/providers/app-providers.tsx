"use client";

import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { LearningProvider } from "@/components/providers/learning-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <LearningProvider>
          <AppShell>{children}</AppShell>
        </LearningProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
