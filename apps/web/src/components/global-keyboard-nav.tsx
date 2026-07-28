"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Command,
  Sparkles,
  GraduationCap,
  ShoppingBag,
} from "lucide-react";
import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { ModeToggle } from "@/components/mode-toggle";

const DEMOS = [
  { path: "/learn", label: "school classroom", icon: GraduationCap, badge: "education" },
  { path: "/checkout", label: "e-commerce store", icon: ShoppingBag, badge: "commerce" },
] as const;

export function GlobalKeyboardNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentIndex = DEMOS.findIndex((d) => d.path === pathname) >= 0
    ? DEMOS.findIndex((d) => d.path === pathname)
    : 0;

  const currentDemo = DEMOS[currentIndex] || DEMOS[0]!;

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % DEMOS.length;
    const target = DEMOS[nextIndex]!;
    setToastMessage(`switched to ${target.label}`);
    router.push(target.path as any);
  };

  const goToPrev = () => {
    const prevIndex = (currentIndex - 1 + DEMOS.length) % DEMOS.length;
    const target = DEMOS[prevIndex]!;
    setToastMessage(`switched to ${target.label}`);
    router.push(target.path as any);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goToNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goToPrev();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-2 duration-200 text-[14px]">
          <Badge className="px-5 py-2.5 bg-slate-900 text-white font-normal shadow-xl flex items-center gap-2 rounded-full">
            <Sparkles className="size-4 text-primary" />
            {toastMessage}
          </Badge>
        </div>
      )}

      {/* Floating Navigation Dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 p-2 rounded-full border border-slate-200 dark:border-zinc-800 bg-background/90 backdrop-blur-md shadow-xl text-foreground text-[14px]">
        <Button
          size="icon-xs"
          variant="ghost"
          onClick={goToPrev}
          title="previous (Ctrl + ←)"
          className="rounded-full"
        >
          <ChevronLeft className="size-4" />
        </Button>

        <div className="flex items-center gap-2 px-3">
          <currentDemo.icon className="size-4 text-primary" />
          <span className="font-normal">{currentDemo.label}</span>
          <span className="text-slate-400 font-mono text-[12px]">
            ({currentIndex + 1}/{DEMOS.length})
          </span>
        </div>

        <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[12px] font-mono text-slate-400 bg-slate-100 dark:bg-zinc-800 rounded-full border border-slate-200 dark:border-zinc-800">
          <Command className="size-3" />
          <span>+</span>
          <span>←/→</span>
        </kbd>

        <Button
          size="icon-xs"
          variant="ghost"
          onClick={goToNext}
          title="next (Ctrl + →)"
          className="rounded-full"
        >
          <ChevronRight className="size-4" />
        </Button>

        <div className="h-4 w-px bg-slate-200 dark:bg-zinc-800 my-auto mx-1" />
        <ModeToggle />
      </div>
    </>
  );
}
