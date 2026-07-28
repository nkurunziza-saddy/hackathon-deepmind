"use client";

import { Card } from "@hackathon-deepmind/ui/components/card";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { ArrowRight, GraduationCap, ShoppingBag, type LucideIcon } from "lucide-react";

export interface SectorItem {
  href: string;
  title: string;
  category: string;
  description: string;
  icon: LucideIcon;
}

export const defaultSectors: SectorItem[] = [
  {
    href: "/learn",
    title: "School Classroom",
    category: "E-Learning",
    description: "Minimalist voice broadcast classroom with real-time 3D ASL sign translation.",
    icon: GraduationCap,
  },
  {
    href: "/checkout",
    title: "E-Commerce Store",
    category: "Shopping",
    description: "Accessible product catalog, item specs, and order checkout.",
    icon: ShoppingBag,
  },
];

export interface SectorGrid1Props {
  title?: string;
  subtitle?: string;
  sectors?: SectorItem[];
}

export function SectorGrid1({
  title = "Core Application Portals",
  subtitle = "Single accessibility layer integrated across School and E-Commerce.",
  sectors = defaultSectors,
}: SectorGrid1Props) {
  return (
    <section className="py-8 sm:py-10 border-y bg-muted/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="typeset mb-6">
          <Badge variant="outline" className="not-typeset mb-1.5 text-[10px]">
            Core Modules
          </Badge>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {sectors.map((sector) => {
            const Icon = sector.icon;
            return (
              <Card
                key={sector.href}
                className="group relative flex flex-col justify-between overflow-hidden border bg-card p-6 transition-all hover:border-primary/50 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {sector.category}
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {sector.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {sector.description}
                  </p>
                </div>

                <div className="pt-6">
                  <Button
                    size="sm"
                    className="w-full justify-between text-xs font-bold"
                    render={<a href={sector.href} />}
                  >
                    <span>Enter {sector.title}</span>
                    <ArrowRight className="size-3.5" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
