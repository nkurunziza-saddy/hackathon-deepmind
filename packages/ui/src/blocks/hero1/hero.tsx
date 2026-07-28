"use client";

import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { ArrowRight, Accessibility, Layers, Zap } from "lucide-react";

export interface Hero1Props {
  title?: string;
  subtitle?: string;
  badges?: string[];
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  metrics?: Array<{ value: string; label: string }>;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export function Hero1({
  title = "Ikiraro Access Engine",
  subtitle = "Zero-configuration sign language translation layer for web applications. Focus on your content while Ikiraro handles real-time 3D ASL rendering and DOM field translation.",
  badges = ["v2.0 Standard", "5 Workflows", "In-Browser 3D ASL"],
  primaryCtaText = "Explore Demos",
  primaryCtaHref = "/gov",
  secondaryCtaText = "E-Learning",
  secondaryCtaHref = "/learn",
  metrics = [
    { value: "0 ms", label: "Server Latency" },
    { value: "5", label: "Workflows" },
    { value: "100%", label: "In-Browser" },
    { value: "200+", label: "Gloss Vocab" },
  ],
  onPrimaryClick,
  onSecondaryClick,
}: Hero1Props) {
  return (
    <section className="border-b bg-muted/10 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="typeset flex flex-col items-start lg:col-span-7">
            <div className="not-typeset flex flex-wrap items-center gap-2 mb-3">
              {badges.map((badge, idx) => (
                <Badge
                  key={badge}
                  variant={idx === 0 ? "default" : "secondary"}
                  className="px-2.5 py-0.5 text-xs font-medium"
                >
                  {idx === 0 && <Accessibility className="mr-1 size-3" />}
                  {idx === 1 && <Layers className="mr-1 size-3" />}
                  {idx === 2 && <Zap className="mr-1 size-3" />}
                  {badge}
                </Badge>
              ))}
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>

            <p className="text-sm text-muted-foreground leading-relaxed mt-2 max-w-xl">
              {subtitle}
            </p>

            <div className="not-typeset flex flex-wrap items-center gap-2.5 pt-4">
              <Button
                size="sm"
                onClick={onPrimaryClick}
                render={primaryCtaHref ? <a href={primaryCtaHref} /> : undefined}
              >
                {primaryCtaText}
                <ArrowRight className="ml-1.5 size-3.5" />
              </Button>
              {secondaryCtaText && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={onSecondaryClick}
                  render={secondaryCtaHref ? <a href={secondaryCtaHref} /> : undefined}
                >
                  {secondaryCtaText}
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border bg-card p-4 shadow-xs">
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-xs font-semibold text-foreground">Runtime Specifications</span>
                <Badge variant="outline" className="text-[10px]">
                  Active
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border bg-background/60 p-3"
                  >
                    <div className="text-xl font-bold font-mono text-foreground">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
