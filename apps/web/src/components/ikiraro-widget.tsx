"use client";

import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import {
  AvatarViewer,
  useAccessibilityMode,
  useHandTracking,
  HandOverlay,
  AudioQueue,
  EarconPlayer,
  WebSpeechProvider,
  AccessibilityShortcutManager,
} from "@ikiraro/sdk";
import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { Button } from "@hackathon-deepmind/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@hackathon-deepmind/ui/components/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@hackathon-deepmind/ui/components/field";
import { Input } from "@hackathon-deepmind/ui/components/input";
import { Separator } from "@hackathon-deepmind/ui/components/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@hackathon-deepmind/ui/components/tabs";
import { cn } from "@hackathon-deepmind/ui/lib/utils";
import {
  Hand,
  Mic,
  Minimize2,
  Square,
  WandSparkles,
  Camera,
  Eye,
  Volume2,
  Keyboard,
  VolumeX,
  RotateCcw,
  Sparkles,
  Bot,
  Send,
  MicOff,
} from "lucide-react";

import { useIkiraro } from "@/lib/ikiraro";

type SignEvent = CustomEvent<{ text?: string }>;

const QUICK_COMMANDS = [
  { label: "Buy Specimen Tee", prompt: "Buy Specimen Tee in size Large" },
  { label: "Fill ID Form", prompt: "Fill in my National ID renewal form" },
  { label: "Book Doctor", prompt: "Book doctor appointment for fever" },
  { label: "Wire $200", prompt: "Send 200 dollars to Kigali Solar Tech" },
  { label: "Dark Mode", prompt: "Switch to dark mode" },
];

export function IkiraroWidget() {
  const { isReady, error, snapshot, translate, translateUnits, startSpeech, stopSpeech, cancel } =
    useIkiraro();

  const { mode, setMode, isAvatarSuppressed, isTtsSuppressed } = useAccessibilityMode();
  const camera = useHandTracking();

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"ai" | "avatar" | "camera" | "accessibility">("ai");
  const [commandInput, setCommandInput] = useState("");
  const [text, setText] = useState("Hello, welcome to Ikiraro Access");
  const [currentCaption, setCurrentCaption] = useState("AI Command Agent Ready");
  const [isBrowserListening, setIsBrowserListening] = useState(false);

  const earconsRef = useRef<EarconPlayer | null>(null);
  const audioQueueRef = useRef<AudioQueue | null>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Earcons and AudioQueue on mount
  useEffect(() => {
    try {
      earconsRef.current = EarconPlayer.getInstance();
      const tts = WebSpeechProvider.getInstance();
      audioQueueRef.current = AudioQueue.getInstance(
        (t) => tts.speak(t),
        () => tts.cancel()
      );
    } catch {
      // Audio fallback graceful ignore
    }
  }, []);

  const handleAICommandDispatch = useCallback((promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    setCurrentCaption(trimmed);
    earconsRef.current?.play("open");

    // Dispatch AI Command event to AICommandHandler
    window.dispatchEvent(
      new CustomEvent("ikiraro:ai-command", { detail: { prompt: trimmed } })
    );

    setCommandInput("");
  }, []);

  // Web Speech API Voice Listening Handler
  const toggleVoiceCapture = useCallback(() => {
    if (typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      if (isBrowserListening && recognitionRef.current) {
        recognitionRef.current.stop();
        setIsBrowserListening(false);
        return;
      }

      try {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-US";

        recognition.onstart = () => {
          setIsBrowserListening(true);
          setCurrentCaption("Listening... Speak your command now");
          earconsRef.current?.play("select");
        };

        recognition.onend = () => {
          setIsBrowserListening(false);
        };

        recognition.onerror = () => {
          setIsBrowserListening(false);
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0]?.[0]?.transcript;
          if (transcript) {
            setCommandInput(transcript);
            handleAICommandDispatch(transcript);
            earconsRef.current?.play("success");
          }
        };

        recognition.start();
      } catch (e) {
        console.warn("Native SpeechRecognition failed, attempting SDK speech fallback", e);
        if (snapshot.speechStatus === "capturing") {
          stopSpeech();
        } else {
          startSpeech({ prompt: "Command for AI assistant" });
        }
      }
    } else {
      // Fallback to Ikiraro Speech Plugin
      if (snapshot.speechStatus === "capturing") {
        stopSpeech();
      } else {
        startSpeech({ prompt: "Command for AI assistant" });
      }
    }
  }, [handleAICommandDispatch, isBrowserListening, snapshot.speechStatus, startSpeech, stopSpeech]);

  // Set up Accessibility Keyboard Shortcuts
  useEffect(() => {
    const shortcutManager = new AccessibilityShortcutManager();

    const unsub = shortcutManager.registerMany([
      {
        key: "a",
        label: "Toggle Assistant",
        description: "Open or minimize ASL Assistant widget (Alt + A)",
        action: () => {
          setOpen((prev) => !prev);
          earconsRef.current?.play("navigate");
        },
      },
      {
        key: "c",
        label: "Toggle Camera",
        description: "Start or stop hand tracking camera (Alt + C)",
        action: () => {
          setOpen(true);
          setActiveTab("camera");
          if (camera.isActive) {
            camera.stop();
          } else {
            camera.start();
          }
          earconsRef.current?.play("select");
        },
      },
      {
        key: "m",
        label: "Voice Speech",
        description: "Toggle microphone speech input (Alt + M)",
        action: () => {
          setOpen(true);
          setActiveTab("ai");
          toggleVoiceCapture();
        },
      },
      {
        key: "r",
        label: "Read Aloud",
        description: "Read main content aloud via screen reader TTS (Alt + R)",
        action: () => {
          const mainText = document.querySelector("main")?.innerText?.slice(0, 300) || "Ikiraro Access assistant ready.";
          if (!isTtsSuppressed) {
            audioQueueRef.current?.speak(mainText, "high");
          }
        },
      },
      {
        key: "1",
        label: "Standard Mode",
        description: "Switch to Standard accessibility mode (Alt + 1)",
        action: () => setMode("standard"),
      },
      {
        key: "2",
        label: "Visual-First Mode",
        description: "Switch to Visual-First mode for Deaf/HOH (Alt + 2)",
        action: () => setMode("visual-first"),
      },
      {
        key: "3",
        label: "Audio-First Mode",
        description: "Switch to Audio-First mode for Visually Impaired (Alt + 3)",
        action: () => setMode("audio-first"),
      },
    ]);

    shortcutManager.mount();
    return () => {
      unsub();
      shortcutManager.unmount();
    };
  }, [camera, isTtsSuppressed, setMode, toggleVoiceCapture]);

  // Listen for custom "ikiraro:sign" events
  useEffect(() => {
    function handleSignRequest(event: Event) {
      const requestedText = (event as SignEvent).detail?.text?.trim();
      if (!requestedText) return;

      setOpen(true);
      setText(requestedText);
      setCurrentCaption(requestedText);
      translate(requestedText);

      earconsRef.current?.play("success");

      if (!isTtsSuppressed) {
        audioQueueRef.current?.speak(`Signing: ${requestedText}`, "normal");
      }
    }

    window.addEventListener("ikiraro:sign", handleSignRequest);
    return () => window.removeEventListener("ikiraro:sign", handleSignRequest);
  }, [isTtsSuppressed, translate]);

  const isCapturingVoice = isBrowserListening || snapshot.speechStatus === "capturing";

  // Derive friendly status
  const friendlyStatus = useMemo(() => {
    if (snapshot.status === "error" || error) return { label: "Error", variant: "destructive" as const };
    if (snapshot.isTranslating) return { label: "Signing ASL", variant: "default" as const };
    if (isCapturingVoice) return { label: "Listening...", variant: "destructive" as const };
    if (camera.isActive) return { label: "Camera Active", variant: "default" as const };
    return { label: "AI Voice Ready", variant: "secondary" as const };
  }, [camera.isActive, error, isCapturingVoice, snapshot.isTranslating, snapshot.status]);

  function handleSignText(nextText = text) {
    const trimmed = nextText.trim();
    if (!trimmed) return;
    setCurrentCaption(trimmed);
    translate(trimmed);
    earconsRef.current?.play("select");
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3">
      {open ? (
        <Card className="w-[440px] max-w-full border-primary/30 bg-card/98 shadow-2xl backdrop-blur-md transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
                  <Bot className="size-4" />
                </span>
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    Ikiraro AI Command
                    <Badge variant="outline" className="text-[10px] font-mono capitalize">
                      {mode}
                    </Badge>
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Speak, type, or sign natural commands to automate the app
                  </CardDescription>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Badge variant={friendlyStatus.variant} className="text-xs font-semibold px-2.5 py-0.5">
                  {friendlyStatus.label}
                </Badge>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Minimize Assistant"
                  onClick={() => {
                    setOpen(false);
                    earconsRef.current?.play("close");
                  }}
                >
                  <Minimize2 className="size-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            {/* Live Caption / Action Status Bar */}
            <div className="rounded-xl border bg-muted/50 p-3 flex items-center justify-between gap-2 shadow-inner">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  Current Command
                </span>
                <p className="text-xs font-semibold text-foreground truncate mt-0.5">
                  "{currentCaption}"
                </p>
              </div>
              <Button
                size="xs"
                variant="ghost"
                title="Repeat Speech Aloud"
                onClick={() => audioQueueRef.current?.speak(currentCaption, "high")}
              >
                <Volume2 className="size-3.5" />
              </Button>
            </div>

            {/* Navigation Tabs */}
            <Tabs
              value={activeTab}
              onValueChange={(v) => setActiveTab(v as any)}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-4 h-9 p-1">
                <TabsTrigger value="ai" className="text-xs gap-1">
                  <Sparkles className="size-3.5" />
                  AI Voice
                </TabsTrigger>
                <TabsTrigger value="avatar" className="text-xs gap-1">
                  <Hand className="size-3.5" />
                  3D Sign
                </TabsTrigger>
                <TabsTrigger value="camera" className="text-xs gap-1">
                  <Camera className="size-3.5" />
                  Camera
                </TabsTrigger>
                <TabsTrigger value="accessibility" className="text-xs gap-1">
                  <Eye className="size-3.5" />
                  Modes
                </TabsTrigger>
              </TabsList>

              {/* Tab 1: AI Command Console */}
              <TabsContent value="ai" className="space-y-3 pt-3">
                {/* Prominent Voice Listening Button */}
                <div className="p-3 rounded-2xl border-2 border-primary/40 bg-primary/5 flex items-center justify-between gap-3 shadow-xs">
                  <div className="min-w-0">
                    <span className="font-bold text-xs text-foreground block">
                      {isCapturingVoice ? "🎙️ Listening to your voice..." : "Voice Command Ready"}
                    </span>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {isCapturingVoice ? "Speak now (e.g. 'Buy Specimen Tee')" : "Click button or press Alt+M to talk"}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant={isCapturingVoice ? "destructive" : "default"}
                    onClick={toggleVoiceCapture}
                    className={cn(
                      "font-bold text-xs px-4 shadow-md shrink-0 transition-transform active:scale-95",
                      isCapturingVoice && "animate-pulse"
                    )}
                  >
                    {isCapturingVoice ? (
                      <>
                        <MicOff className="size-4 mr-1.5" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Mic className="size-4 mr-1.5" />
                        Start Voice
                      </>
                    )}
                  </Button>
                </div>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="ai-command-input" className="text-xs font-bold flex items-center gap-1.5">
                      <Sparkles className="size-3.5 text-primary" />
                      Type AI Command
                    </FieldLabel>
                    <div className="flex gap-2">
                      <Input
                        id="ai-command-input"
                        value={commandInput}
                        onChange={(e) => setCommandInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleAICommandDispatch(commandInput);
                        }}
                        placeholder="e.g. 'Buy Specimen Tee', 'Fill my ID form'..."
                        className="h-10 text-xs"
                      />
                      <Button
                        size="sm"
                        onClick={() => handleAICommandDispatch(commandInput)}
                        className="font-bold text-xs px-3"
                      >
                        <Send className="size-3.5 mr-1" />
                        Execute
                      </Button>
                    </div>
                  </Field>
                </FieldGroup>

                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-muted-foreground block">Quick Voice/Text Commands:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_COMMANDS.map((cmd) => (
                      <button
                        key={cmd.label}
                        type="button"
                        onClick={() => handleAICommandDispatch(cmd.prompt)}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full border bg-muted/40 hover:bg-primary/10 hover:border-primary/50 transition-all text-foreground"
                      >
                        {cmd.label}
                      </button>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Tab 2: 3D Sign Language Avatar */}
              <TabsContent value="avatar" className="space-y-3 pt-3">
                {isAvatarSuppressed ? (
                  <div className="h-[180px] rounded-xl border bg-muted/30 flex flex-col items-center justify-center p-6 text-center space-y-2">
                    <VolumeX className="size-8 text-muted-foreground" />
                    <p className="text-xs font-semibold text-foreground">3D Avatar Suppressed in Audio-First Mode</p>
                    <p className="text-[11px] text-muted-foreground">Screen reader audio TTS is currently prioritized.</p>
                  </div>
                ) : (
                  <div className="relative h-[200px] overflow-hidden rounded-xl border bg-slate-900 shadow-md">
                    <AvatarViewer
                      envelope={snapshot.lastEnvelope}
                      modelUrl="/models/avatar.glb"
                      className="h-full w-full"
                    />
                    {snapshot.isTranslating && (
                      <div className="absolute left-3 top-3 rounded-full bg-primary/90 text-primary-foreground px-3 py-1 text-xs font-semibold shadow-md animate-pulse flex items-center gap-1.5">
                        <Hand className="size-3" />
                        Generating ASL Movements...
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <Input
                    value={text}
                    disabled={!isReady}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSignText();
                    }}
                    placeholder="Type text to sign..."
                    className="h-9 text-xs"
                  />
                  <Button
                    size="sm"
                    disabled={!isReady || snapshot.isTranslating}
                    onClick={() => handleSignText()}
                    className="font-semibold text-xs"
                  >
                    <WandSparkles className="size-3.5 mr-1" />
                    Sign
                  </Button>
                </div>
              </TabsContent>

              {/* Tab 3: Hand Tracking Camera Input */}
              <TabsContent value="camera" className="space-y-3 pt-3">
                <div className="relative h-[200px] overflow-hidden rounded-xl border bg-black shadow-md flex items-center justify-center">
                  <video
                    ref={camera.videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="h-full w-full object-cover scale-x-[-1]"
                  />
                  <HandOverlay tracking={camera.tracking} />

                  {!camera.isActive && (
                    <div className="absolute inset-0 bg-background/80 backdrop-blur flex flex-col items-center justify-center p-6 text-center space-y-3">
                      <Camera className="size-8 text-primary" />
                      <div>
                        <h4 className="font-bold text-xs">Sign Language Camera</h4>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          Use your webcam to perform ASL hand gestures directly into the browser.
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => camera.start()}
                        className="font-bold text-xs"
                      >
                        Start Camera Input
                      </Button>
                    </div>
                  )}

                  {camera.isActive && (
                    <div className="absolute top-2 left-2 bg-background/80 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                      {camera.fps} FPS ({camera.delegate || "GPU"})
                    </div>
                  )}
                </div>

                {camera.isActive && (
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-lg border bg-muted/40 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-muted-foreground block">
                          Detected Gesture
                        </span>
                        <span className="font-mono font-bold text-primary">
                          {camera.tracking.currentWord || "Waiting for gesture..."}
                        </span>
                      </div>
                      <Button
                        size="xs"
                        disabled={!camera.tracking.sentenceText}
                        onClick={() => {
                          const gestureText = camera.tracking.sentenceText;
                          if (gestureText) {
                            handleAICommandDispatch(gestureText);
                            camera.clear();
                          }
                        }}
                      >
                        Execute Gesture
                      </Button>
                    </div>

                    <div className="flex justify-between items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => camera.clear()}
                        className="text-xs flex-1"
                      >
                        <RotateCcw className="size-3 mr-1" /> Clear
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => camera.stop()}
                        className="text-xs flex-1"
                      >
                        Stop Camera
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Tab 4: Accessibility Modes & Shortcuts */}
              <TabsContent value="accessibility" className="space-y-3 pt-3">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-foreground block">Active Accessibility Mode</span>
                  <div className="grid grid-cols-3 gap-2">
                    <ModeCard
                      active={mode === "standard"}
                      title="Standard"
                      description="3D Avatar + Text + Voice"
                      icon={Hand}
                      onClick={() => setMode("standard")}
                    />
                    <ModeCard
                      active={mode === "visual-first"}
                      title="Visual-First"
                      description="For Deaf / Hard of Hearing"
                      icon={Eye}
                      onClick={() => setMode("visual-first")}
                    />
                    <ModeCard
                      active={mode === "audio-first"}
                      title="Audio-First"
                      description="For Blind / Low Vision"
                      icon={Volume2}
                      onClick={() => setMode("audio-first")}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <span className="text-xs font-bold flex items-center gap-1.5 text-foreground">
                    <Keyboard className="size-3.5 text-primary" />
                    Keyboard Shortcuts Reference
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono text-muted-foreground bg-muted/30 p-2.5 rounded-xl border">
                    <div><kbd className="font-bold text-foreground">Alt + A</kbd>: Toggle Widget</div>
                    <div><kbd className="font-bold text-foreground">Alt + C</kbd>: Sign Camera</div>
                    <div><kbd className="font-bold text-foreground">Alt + M</kbd>: Voice Mic</div>
                    <div><kbd className="font-bold text-foreground">Alt + R</kbd>: Read Page</div>
                    <div><kbd className="font-bold text-foreground">Alt + 1..3</kbd>: Change Modes</div>
                    <div><kbd className="font-bold text-foreground">Ctrl + ←/→</kbd>: Next Demo</div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      ) : null}

      {/* Floating Trigger Button */}
      <Button
        type="button"
        size="lg"
        className={cn(
          "h-12 rounded-full px-4 shadow-2xl transition-transform hover:scale-105",
          isCapturingVoice && "border-2 border-destructive animate-pulse"
        )}
        aria-label="Open Ikiraro ASL accessibility assistant"
        onClick={() => {
          setOpen((prev) => !prev);
          earconsRef.current?.play("open");
        }}
      >
        <Bot className="size-5 mr-2 text-primary-foreground" />
        <span>Ikiraro AI Agent</span>
        <Badge
          variant={isCapturingVoice ? "destructive" : "secondary"}
          className="ml-2 font-mono text-[10px] capitalize"
        >
          {isCapturingVoice ? "mic on" : snapshot.isTranslating ? "signing" : mode}
        </Badge>
      </Button>
    </div>
  );
}

function ModeCard({
  active,
  title,
  description,
  icon: Icon,
  onClick,
}: {
  active: boolean;
  title: string;
  description: string;
  icon: any;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col text-left p-2 rounded-xl border transition-all text-xs",
        active
          ? "border-primary bg-primary/10 font-bold text-foreground shadow-xs"
          : "hover:bg-muted/50 border-border text-muted-foreground"
      )}
    >
      <div className="flex items-center gap-1.5 mb-1">
        <Icon className={cn("size-3.5", active ? "text-primary" : "text-muted-foreground")} />
        <span>{title}</span>
      </div>
      <span className="text-[10px] text-muted-foreground leading-tight">{description}</span>
    </button>
  );
}
