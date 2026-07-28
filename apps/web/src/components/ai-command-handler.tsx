"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AudioQueue, WebSpeechProvider, useAccessibilityMode } from "@ikiraro/sdk";
import { useIkiraro } from "@/lib/ikiraro";
import type { AICommandResponse } from "@/app/api/command/route";

export function AICommandHandler() {
  const router = useRouter();
  const pathname = usePathname();
  const { setTheme } = useTheme();
  const { isTtsSuppressed, setMode } = useAccessibilityMode();
  const { translate } = useIkiraro();

  useEffect(() => {
    async function handleAICommand(e: Event) {
      const customEvent = e as CustomEvent<{ prompt: string }>;
      const prompt = customEvent.detail?.prompt?.trim();
      if (!prompt) return;

      try {
        const res = await fetch("/api/command", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, currentPath: pathname }),
        });

        if (!res.ok) return;

        const data: AICommandResponse = await res.json();

        // 1. Navigation if required
        if (data.navigatePath && data.navigatePath !== pathname) {
          router.push(data.navigatePath as any);
        }

        // 2. Action Executions
        if (data.action === "SET_THEME" && data.payload?.theme) {
          setTheme(data.payload.theme);
        } else if (data.action === "SET_ACCESSIBILITY_MODE" && data.payload?.mode) {
          setMode(data.payload.mode);
        } else if (data.action === "ADD_TO_CART") {
          window.dispatchEvent(
            new CustomEvent("ikiraro:add-cart", { detail: data.payload })
          );
        } else if (
          data.action === "FILL_GOV_FORM" ||
          data.action === "FILL_CLINIC_FORM" ||
          data.action === "FILL_BANK_FORM"
        ) {
          window.dispatchEvent(
            new CustomEvent("ikiraro:fill-form", { detail: data.payload })
          );
        }

        // 3. Audio Speech Announcement
        if (!isTtsSuppressed && data.speechResponse) {
          const tts = WebSpeechProvider.getInstance();
          const queue = AudioQueue.getInstance(
            (t) => tts.speak(t),
            () => tts.cancel()
          );
          queue.speak(data.speechResponse, "high");
        }

        // 4. ASL 3D Sign Translation
        if (data.signText) {
          translate(data.signText);
        }
      } catch (err) {
        console.error("AI Command Execution Error:", err);
      }
    }

    window.addEventListener("ikiraro:ai-command", handleAICommand);
    return () => window.removeEventListener("ikiraro:ai-command", handleAICommand);
  }, [isTtsSuppressed, pathname, router, setMode, setTheme, translate]);

  return null;
}
