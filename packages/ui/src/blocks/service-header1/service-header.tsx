"use client";

import type React from "react";
import type { LucideIcon } from "lucide-react";

export interface ServiceHeader1Props {
  badgeText?: string;
  badgeIcon?: LucideIcon;
  title: string;
  description?: string;
  statusText?: string;
  sectorTag?: string;
  children?: React.ReactNode;
}

export function ServiceHeader1({
  title,
  description,
  children,
}: ServiceHeader1Props) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b pb-4">
      <div className="typeset max-w-3xl">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>

      {children && <div className="shrink-0">{children}</div>}
    </header>
  );
}
