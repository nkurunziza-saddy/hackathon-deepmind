"use client";

import { useState } from "react";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Portal, PortalBackdrop } from "@hackathon-deepmind/ui/components/portal";
import { companyLinks, productLinks } from "./nav-links";
import { LinkItem } from "./sheard";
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
        <Portal className="top-14">
          <PortalBackdrop onClick={() => setOpen(false)} />
          <div className="relative z-50 flex flex-col gap-4 bg-background p-6 shadow-lg border-b max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product</span>
              {productLinks.map((item, i) => (
                <LinkItem key={`m-prod-${i}`} {...item} />
              ))}
            </div>
            <div className="flex flex-col gap-2 pt-2 border-t">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Company</span>
              {companyLinks.map((item, i) => (
                <LinkItem key={`m-comp-${i}`} {...item} />
              ))}
            </div>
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
