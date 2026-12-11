"use client";

import { useEffect, useState } from "react";
import { Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const GAME_THEME_STORAGE_KEY = "portfolio-game-theme";

export function GameThemeToggle({ className }: { className?: string }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    let saved = false;

    try {
      saved = window.localStorage.getItem(GAME_THEME_STORAGE_KEY) === "on";
    } catch {
      // Keep the standard theme if browser storage is unavailable.
    }

    setEnabled(saved);
    document.documentElement.dataset.gameTheme = saved ? "on" : "off";
  }, []);

  function toggleGameTheme() {
    const nextEnabled = !enabled;
    setEnabled(nextEnabled);
    document.documentElement.dataset.gameTheme = nextEnabled ? "on" : "off";

    try {
      window.localStorage.setItem(GAME_THEME_STORAGE_KEY, nextEnabled ? "on" : "off");
    } catch {
      // The selection remains active for this visit if it cannot be saved.
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      aria-pressed={enabled}
      aria-label={enabled ? "Turn off game theme" : "Turn on game theme"}
      className={cn("h-10 gap-1.5 px-2.5 text-xs sm:text-sm", className)}
      onClick={toggleGameTheme}
    >
      <Gamepad2 className="size-4" aria-hidden="true" />
      <span>Game theme</span>
    </Button>
  );
}
