"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      aria-pressed={isDark}
      aria-label="Toggle theme"
      className={cn(
        "group relative h-10 w-[74px] rounded-full border-border bg-card/96 px-1.5 shadow-[var(--shadow-soft)] backdrop-blur-sm",
        className,
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="pointer-events-none absolute inset-y-1 left-1.5 w-8 rounded-full bg-foreground transition-transform duration-300 ease-out group-hover:scale-[1.03] dark:translate-x-[30px]" />
      <span className="relative z-10 flex w-full items-center justify-between text-muted-foreground">
        <span
          className={cn(
            "flex size-8 items-center justify-center transition-colors duration-300",
            !isDark && "text-background",
          )}
        >
          <SunMedium className="size-4" />
        </span>
        <span
          className={cn(
            "flex size-8 items-center justify-center transition-colors duration-300",
            isDark && "text-background",
          )}
        >
          <MoonStar className="size-4" />
        </span>
      </span>
    </Button>
  );
}
