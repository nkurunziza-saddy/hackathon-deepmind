"use client";

import { Sparkles } from "lucide-react";

export function LatestChange() {
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-card p-3 text-xs shadow-xs">
      <Sparkles className="size-4 shrink-0 text-primary" />
      <div className="flex flex-col">
        <span className="font-medium text-foreground">Sign Layer v2.0</span>
        <span className="text-muted-foreground">Universal ASL Embed</span>
      </div>
    </div>
  );
}
