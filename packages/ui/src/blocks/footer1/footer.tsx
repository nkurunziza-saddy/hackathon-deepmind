"use client";

import { Logo } from "@hackathon-deepmind/ui/components/logo";
import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { Accessibility } from "lucide-react";

export function Footer1() {
  return (
    <footer className="border-t bg-card py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 max-w-md">
            <div className="flex items-center gap-2">
              <Logo className="h-6 w-auto" />
              <span className="font-bold text-lg text-foreground">Ikiraro Access</span>
              <Badge variant="secondary" className="text-xs">
                Hackathon Demo
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              An embeddable sign language accessibility layer for web services — translating text and speech into live ASL avatars directly inside existing user flows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
            <a href="/gov" className="hover:text-foreground transition-colors">
              Government
            </a>
            <a href="/learn" className="hover:text-foreground transition-colors">
              Education
            </a>
            <a href="/checkout" className="hover:text-foreground transition-colors">
              Commerce
            </a>
            <a href="/clinic" className="hover:text-foreground transition-colors">
              Healthcare
            </a>
            <a href="/bank" className="hover:text-foreground transition-colors">
              Banking
            </a>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Accessibility className="size-4 text-primary" />
            <span>Universal Sign Language Accessibility Architecture</span>
          </div>
          <div>© {new Date().getFullYear()} Ikiraro Access Platform. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
