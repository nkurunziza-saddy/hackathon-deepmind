"use client";

import Link from "next/link";
import { PageNav } from "@/components/page-nav";
import { IkiraroWidget } from "@/components/ikiraro-widget";
import { Footer1 } from "@hackathon-deepmind/ui/blocks/footer1/footer";
import { ArrowRight, GraduationCap, ShoppingBag, Landmark, Building2, HeartPulse } from "lucide-react";

const WORKFLOWS = [
  {
    href: "/learn",
    title: "School Classroom",
    badge: "E-Learning",
    description: "Voice broadcast classroom with real-time 3D ASL sign translation.",
    icon: GraduationCap,
  },
  {
    href: "/checkout",
    title: "E-Commerce Store",
    badge: "Shopping",
    description: "Accessible product catalog, item specs, and order checkout.",
    icon: ShoppingBag,
  },
  {
    href: "/gov",
    title: "Civil Documents",
    badge: "Government",
    description: "National ID renewal form with field-level sign translation.",
    icon: Landmark,
  },
  {
    href: "/bank",
    title: "Wire Transfers",
    badge: "Banking",
    description: "Account balance disclosures and wire transfer authorization.",
    icon: Building2,
  },
  {
    href: "/clinic",
    title: "Patient Consultations",
    badge: "Healthcare",
    description: "Virtual doctor consultation booking and medical intake.",
    icon: HeartPulse,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageNav active="/" />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-16 space-y-10">
        {/* Intro */}
        <section className="typeset">
          <h1>Ikiraro Access Engine</h1>
          <p>
            An embedded sign language translation layer for web applications.
            Focus on your core workflow while Ikiraro handles real-time 3D ASL avatar rendering and DOM field translation.
          </p>
        </section>

        {/* Workflows */}
        <section className="space-y-4">
          <div className="typeset">
            <h2>Workflows</h2>
            <p>Select a sector application below to test embedded sign language translation in action.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {WORKFLOWS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href as any}
                  className="group block rounded-xl border bg-card p-4 transition-all hover:border-primary/50 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </div>
                    <span className="text-[10px] font-medium text-muted-foreground border px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                    {item.title}
                    <ArrowRight className="size-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <Footer1 />
      <IkiraroWidget />
    </div>
  );
}
