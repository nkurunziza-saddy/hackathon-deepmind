"use client";

import Link from "next/link";
import { ModeToggle } from "./mode-toggle";
import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { Logo } from "@hackathon-deepmind/ui/components/logo";
import { GraduationCap, ShoppingBag } from "lucide-react";

export function PageNav({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b py-4 mb-8 sm:mb-12 transition-all text-[14px]">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        {/* Brand & Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex size-8 items-center justify-center rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-slate-100 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Logo className="size-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium tracking-tight text-foreground">
              ikiraro access
            </span>
            <Badge variant="outline" className="text-[12px] px-2 py-0.5 border-slate-200 dark:border-zinc-800 text-slate-500 rounded-full font-normal">
              asl
            </Badge>
          </div>
        </Link>

        {/* Navigation Tabs for School & E-Commerce */}
        <div className="flex items-center gap-1 bg-slate-100/80 dark:bg-zinc-900/80 p-1.5 rounded-full border border-slate-200/50 dark:border-zinc-800/50">
          <Link
            href="/learn"
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-medium transition-all ${
              active === "/learn"
                ? "bg-white dark:bg-zinc-800 text-slate-900 dark:text-slate-100 shadow-xs"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            <GraduationCap className="size-4" />
            <span>school</span>
          </Link>

          <Link
            href="/checkout"
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-medium transition-all ${
              active === "/checkout"
                ? "bg-white dark:bg-zinc-800 text-slate-900 dark:text-slate-100 shadow-xs"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            <ShoppingBag className="size-4" />
            <span>e-commerce</span>
          </Link>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
