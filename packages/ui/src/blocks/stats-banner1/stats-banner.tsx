"use client";

import { Badge } from "@hackathon-deepmind/ui/components/badge";

export interface StatItem {
  value: string;
  label: string;
  subtext?: string;
}

export interface StatsBanner1Props {
  title?: string;
  subtitle?: string;
  stats?: StatItem[];
}

export function StatsBanner1({
  title = "Embedded Infrastructure",
  subtitle = "Runs directly inside the page DOM with client-side 3D rendering.",
  stats = [
    { value: "0 ms", label: "Server Latency", subtext: "Client-side pipeline" },
    { value: "5", label: "Sector Integrations", subtext: "Zero per-sector rework" },
    { value: "200+", label: "Gloss Vocabulary", subtext: "Direct sign mapping" },
    { value: "100%", label: "Web Standard", subtext: "Desktop & mobile" },
  ],
}: StatsBanner1Props) {
  return (
    <section className="py-6 sm:py-8 bg-card border-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="typeset max-w-2xl mb-6">
          <Badge variant="outline" className="not-typeset mb-1 text-[10px]">
            Performance
          </Badge>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((st) => (
            <div
              key={st.label}
              className="rounded-lg border bg-muted/20 p-4 shadow-xs"
            >
              <div className="text-2xl font-bold font-mono text-primary">
                {st.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-foreground">
                {st.label}
              </div>
              {st.subtext && (
                <div className="text-[10px] text-muted-foreground mt-0.5">
                  {st.subtext}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
