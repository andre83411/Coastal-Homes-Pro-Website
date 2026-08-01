"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/class-names";
import type { NavigationItem } from "./navigation";

export interface DesktopNavigationProps {
  items: readonly NavigationItem[];
}

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden lg:block">
      <ul className="flex items-center gap-1 xl:gap-2">
        {items.map((item) => {
          const isActive = isActivePath(pathname, item.href);

          return (
            <li key={item.href}>
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-12 items-center rounded-control border-b-2 px-3 py-2 text-base font-bold no-underline transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus xl:px-4",
                  isActive
                    ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                    : "border-transparent text-body hover:border-brand-primary hover:bg-muted-surface hover:text-brand-primary",
                )}
                href={item.href}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
