"use client";

import { useState } from "react";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Portal, PortalBackdrop } from "@hackathon-deepmind/ui/components/portal";
import { navLinks } from "./header";
import { Menu, X } from "lucide-react";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        size="icon"
        variant="ghost"
        onClick={() => setOpen(!open)}
        aria-label="Toggle Menu"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {open && (
        <Portal className="top-14" id="mobile-menu">
          <PortalBackdrop onClick={() => setOpen(false)} />
          <div className="relative z-50 flex flex-col gap-3 bg-background p-6 shadow-lg border-b">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t">
              <Button variant="outline" className="w-full">Sign In</Button>
              <Button className="w-full">Get Started</Button>
            </div>
          </div>
        </Portal>
      )}
    </div>
  );
}
