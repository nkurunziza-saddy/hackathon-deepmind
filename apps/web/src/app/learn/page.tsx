"use client";

import { useState, useRef, useCallback } from "react";
import { PageNav } from "@/components/page-nav";
import { IkiraroWidget } from "@/components/ikiraro-widget";
import { AvatarViewer, WebSpeechProvider, AudioQueue } from "@ikiraro/sdk";
import { useIkiraro } from "@/lib/ikiraro";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Mic, MicOff, Volume2, Hand, Sparkles } from "lucide-react";

export default function LearnPage() {
  const { snapshot, translate } = useIkiraro();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState(
    "Welcome students. Today we are learning quantum superposition."
  );
  const [activeView, setActiveView] = useState<"asl" | "text" | "audio">("asl");

  const recognitionRef = useRef<any>(null);

  const handleSpeechInput = useCallback(
    (spokenText: string) => {
      if (!spokenText.trim()) return;
      setTranscript(spokenText);
      translate(spokenText);

      try {
        const tts = WebSpeechProvider.getInstance();
        const queue = AudioQueue.getInstance(
          (t) => tts.speak(t),
          () => tts.cancel()
        );
        queue.speak(spokenText, "high");
      } catch {
        // Fallback ignore
      }
    },
    [translate]
  );

  const toggleMic = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)
    ) {
      if (isListening && recognitionRef.current) {
        recognitionRef.current.stop();
        setIsListening(false);
        return;
      }

      try {
        const SpeechRecognition =
          (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onerror = () => setIsListening(false);

        recognition.onresult = (event: any) => {
          const currentText = Array.from(event.results)
            .map((result: any) => result[0].transcript)
            .join("");

          setTranscript(currentText);
          handleSpeechInput(currentText);
        };

        recognition.start();
      } catch {
        setIsListening(false);
      }
    } else {
      const demoPhrases = [
        "Today we learn quantum superposition.",
        "A particle exists in multiple states at once.",
        "When measured, the wave function collapses into one state.",
      ];
      const nextPhrase = demoPhrases[Math.floor(Math.random() * demoPhrases.length)]!;
      handleSpeechInput(nextPhrase);
    }
  }, [handleSpeechInput, isListening]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-zinc-950 dark:text-slate-100 flex flex-col justify-between font-sans text-[14px]">
      <PageNav active="/learn" />

      {/* Main Spacious Focus Screen */}
      <main className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full px-8 pt-8 sm:pt-12 pb-32 space-y-12 text-center">
        {/* 1. Teacher Voice Trigger Button */}
        <div className="flex flex-col items-center gap-6">
          <Button
            type="button"
            size="lg"
            onClick={toggleMic}
            className={`size-28 rounded-full shadow-lg transition-all duration-300 flex flex-col items-center justify-center gap-2 ${
              isListening
                ? "bg-red-600 hover:bg-red-700 text-white animate-pulse ring-8 ring-red-100 dark:ring-red-950 scale-105"
                : "bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 hover:scale-105"
            }`}
          >
            {isListening ? (
              <MicOff className="size-8" />
            ) : (
              <Mic className="size-8" />
            )}
            <span className="text-[14px] font-medium">
              {isListening ? "listening" : "start voice"}
            </span>
          </Button>

          <div className="space-y-2">
            <h1 className="text-[14px] font-semibold text-slate-900 dark:text-slate-100">
              {isListening ? "teacher speaking" : "tap to speak as teacher"}
            </h1>
            <p className="text-[14px] text-slate-500">
              real-time translation into 3D sign language, audio, and captions
            </p>
          </div>
        </div>

        {/* 2. Live Transcribed Sentence Box */}
        <div className="w-full p-10 rounded-3xl border border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/30 space-y-4">
          <div className="flex items-center justify-center gap-2 text-[14px] font-medium text-slate-400">
            <Sparkles className="size-4 text-primary" />
            <span>live teacher transcript</span>
          </div>

          <p className="text-[14px] font-medium leading-relaxed text-slate-800 dark:text-slate-200">
            "{transcript}"
          </p>
        </div>

        {/* 3. Student Output Translation Display */}
        <div className="w-full space-y-6">
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveView("asl")}
              className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition-all flex items-center gap-2 ${
                activeView === "asl"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm"
                  : "bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
              }`}
            >
              <Hand className="size-4" />
              <span>3D sign language avatar</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView("audio")}
              className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition-all flex items-center gap-2 ${
                activeView === "audio"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm"
                  : "bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
              }`}
            >
              <Volume2 className="size-4" />
              <span>screen reader & audio</span>
            </button>
          </div>

          {activeView === "asl" ? (
            <div className="relative h-[340px] w-full max-w-lg mx-auto rounded-3xl overflow-hidden border border-slate-100 dark:border-zinc-800 bg-slate-900 shadow-lg">
              <AvatarViewer
                envelope={snapshot.lastEnvelope}
                modelUrl="/models/avatar.glb"
                className="h-full w-full"
              />
            </div>
          ) : (
            <div className="p-10 rounded-3xl border border-slate-100 dark:border-zinc-800 bg-slate-900 text-white shadow-lg space-y-6 max-w-lg mx-auto text-[14px]">
              <p className="font-medium leading-relaxed text-amber-200">
                "{transcript}"
              </p>
              <Button
                size="sm"
                onClick={() => {
                  const tts = WebSpeechProvider.getInstance();
                  const queue = AudioQueue.getInstance((t) => tts.speak(t), () => tts.cancel());
                  queue.speak(transcript, "high");
                }}
                className="font-medium text-[14px] px-5 py-2 rounded-full"
              >
                <Volume2 className="size-4 mr-2" /> speak aloud again
              </Button>
            </div>
          )}
        </div>
      </main>

      <div className="pb-12">
        <IkiraroWidget />
      </div>
    </div>
  );
}
