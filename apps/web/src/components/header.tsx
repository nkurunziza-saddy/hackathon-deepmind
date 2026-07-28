"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ModeToggle } from "./mode-toggle";

export default function Header() {
  const pathname = usePathname();
  const links = [
    { to: "/", label: "Ikiraro Access" },
    { to: "/gov", label: "Government" },
    { to: "/learn", label: "Education" },
    { to: "/checkout", label: "Checkout" },
  ] as const;

  return (
    <header className="border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-row items-center justify-between gap-4 px-4 py-3">
        <nav className="flex flex-wrap items-center gap-1 text-sm">
          {links.map(({ to, label }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                href={to}
                className={
                  active
                    ? "rounded-lg bg-primary px-3 py-1.5 font-medium text-primary-foreground"
                    : "rounded-lg px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
