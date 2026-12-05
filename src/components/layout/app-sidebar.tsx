"use client";

import {
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLearning } from "@/components/providers/learning-provider";
import { cn } from "@/lib/utils";

function formatSessionDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-1 py-1 text-sidebar-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
        collapsed && "justify-center px-0",
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
        <Brain className="size-4" aria-hidden />
      </span>
      <span className={cn("min-w-0", collapsed && "sr-only")}>
        <span className="block font-heading text-sm font-semibold tracking-tight">
          Think First
        </span>
        <span className="block text-xs text-muted-foreground">Learn before the answer</span>
      </span>
    </Link>
  );
}

export function SidebarBody({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { sessions, selectedSessionId, selectSession, startNewSession } = useLearning();
  const aboutActive = pathname === "/about";

  return (
    <div className="flex h-full flex-col">
      <div className={cn("flex items-center px-3 pt-4 pb-3", collapsed && "justify-center px-2")}>
        <SidebarBrand collapsed={collapsed} />
      </div>

      <div className={cn("px-3 pb-3", collapsed && "px-2")}>
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                className="w-full bg-indigo-600 text-white hover:bg-indigo-600/90"
                size="icon"
                aria-label="New learning session"
                onClick={() => {
                  startNewSession();
                  onNavigate?.();
                }}
              >
                <Plus />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">New learning session</TooltipContent>
          </Tooltip>
        ) : (
          <Button
            type="button"
            className="h-9 w-full justify-start bg-indigo-600 text-white hover:bg-indigo-600/90"
            onClick={() => {
              startNewSession();
              onNavigate?.();
            }}
          >
            <Plus data-icon="inline-start" />
            New learning session
          </Button>
        )}
      </div>

      <Separator />

      <div className="flex min-h-0 flex-1 flex-col">
        <p
          className={cn(
            "px-4 pt-3 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase",
            collapsed && "sr-only",
          )}
        >
          Previous sessions
        </p>
        <ScrollArea className="min-h-0 flex-1">
          <nav aria-label="Previous learning sessions" className="flex flex-col gap-0.5 px-2 pb-3">
            {sessions.map((session) => {
              const active = !aboutActive && selectedSessionId === session.id;
              const control = (
                <button
                  type="button"
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center rounded-lg px-2 py-2 text-left text-sm transition-colors outline-none hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-ring/50",
                    active && "bg-sidebar-accent text-sidebar-accent-foreground",
                    collapsed && "justify-center px-0",
                  )}
                  onClick={() => {
                    selectSession(session.id);
                    onNavigate?.();
                  }}
                >
                  <span
                    className={cn(
                      "min-w-0 flex-1",
                      collapsed && "sr-only",
                    )}
                  >
                    <span className="block truncate font-medium">{session.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {formatSessionDate(session.updatedAt)}
                    </span>
                  </span>
                  {collapsed ? (
                    <span className="size-2 rounded-full bg-indigo-500" aria-hidden />
                  ) : null}
                </button>
              );

              if (!collapsed) {
                return <div key={session.id}>{control}</div>;
              }

              return (
                <Tooltip key={session.id}>
                  <TooltipTrigger asChild>{control}</TooltipTrigger>
                  <TooltipContent side="right">{session.title}</TooltipContent>
                </Tooltip>
              );
            })}
          </nav>
        </ScrollArea>
      </div>

      <Separator />

      <div className={cn("flex flex-col gap-2 p-3", collapsed && "items-center px-2")}>
        <Link
          href="/about"
          aria-current={aboutActive ? "page" : undefined}
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-2 rounded-lg px-2 py-2 text-sm outline-none transition-colors hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-ring/50",
            aboutActive && "bg-sidebar-accent text-sidebar-accent-foreground",
            collapsed && "justify-center px-0",
          )}
        >
          <BookOpen className="size-4 shrink-0" aria-hidden />
          <span className={cn(collapsed && "sr-only")}>About Think First</span>
        </Link>
        <ThemeToggle collapsed={collapsed} />
      </div>
    </div>
  );
}

export function AppSidebar() {
  const { sidebarCollapsed, setSidebarCollapsed } = useLearning();

  return (
    <aside
      className={cn(
        "relative hidden h-dvh shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-out md:flex md:flex-col",
        sidebarCollapsed ? "w-[72px]" : "w-72",
      )}
    >
      <SidebarBody collapsed={sidebarCollapsed} />
      <Button
        type="button"
        variant="outline"
        size="icon-xs"
        className="absolute top-5 -right-3 z-10 hidden size-6 rounded-full bg-background md:inline-flex"
        aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
      >
        {sidebarCollapsed ? <ChevronRight /> : <ChevronLeft />}
      </Button>
    </aside>
  );
}
