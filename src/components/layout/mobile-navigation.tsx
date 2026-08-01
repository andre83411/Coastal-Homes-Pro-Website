"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/class-names";
import type { NavigationItem } from "./navigation";

export interface MobileNavigationProps {
  businessName: string;
  items: readonly NavigationItem[];
  phone: string;
  phoneDisplay: string;
  quoteHref: string;
  quoteLabel: string;
}

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation({
  businessName,
  items,
  phone,
  phoneDisplay,
  quoteHref,
  quoteLabel,
}: MobileNavigationProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousBodyOverflow = useRef("");
  const shouldRestoreFocus = useRef(true);
  const [isOpen, setIsOpen] = useState(false);

  const restoreBodyScroll = useCallback(() => {
    document.body.style.overflow = previousBodyOverflow.current;
  }, []);

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    previousBodyOverflow.current = document.body.style.overflow;
    shouldRestoreFocus.current = true;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    setIsOpen(true);
    requestAnimationFrame(() => closeButtonRef.current?.focus());
  };

  useEffect(() => {
    closeMenu();
  }, [closeMenu, pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [closeMenu, isOpen]);

  useEffect(() => {
    return () => restoreBodyScroll();
  }, [restoreBodyScroll]);

  return (
    <div className="lg:hidden">
      <button
        aria-controls="mobile-navigation-dialog"
        aria-expanded={isOpen}
        aria-label="Open navigation menu"
        className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-control border border-border bg-surface text-body hover:bg-muted-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
        onClick={openMenu}
        ref={menuButtonRef}
        type="button"
      >
        <svg aria-hidden="true" className="size-7" fill="none" viewBox="0 0 24 24">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </svg>
      </button>

      <dialog
        aria-label="Mobile navigation"
        className="mobile-menu-dialog fixed inset-y-0 right-0 m-0 ml-auto h-dvh max-h-none w-[min(90vw,24rem)] max-w-none border-0 bg-surface p-0 text-body shadow-raised"
        id="mobile-navigation-dialog"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        onClose={() => {
          setIsOpen(false);
          restoreBodyScroll();
          if (shouldRestoreFocus.current) menuButtonRef.current?.focus();
          shouldRestoreFocus.current = true;
        }}
        ref={dialogRef}
      >
        <div className="flex min-h-dvh flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
            <p className="mb-0 break-words text-base font-extrabold leading-6">
              {businessName}
            </p>
            <button
              aria-label="Close navigation menu"
              className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-control border border-border bg-surface text-body hover:bg-muted-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
              onClick={closeMenu}
              ref={closeButtonRef}
              type="button"
            >
              <svg aria-hidden="true" className="size-7" fill="none" viewBox="0 0 24 24">
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-5">
            <ul className="grid gap-1">
              {items.map((item) => {
                const isActive = isActivePath(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-control border-l-4 px-4 py-3 text-lg font-bold no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus",
                        isActive
                          ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                          : "border-transparent text-body hover:border-brand-primary hover:bg-muted-surface",
                      )}
                      href={item.href}
                      onClick={() => {
                        shouldRestoreFocus.current = false;
                        closeMenu();
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="grid gap-3 border-t border-border bg-page p-5">
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-control border-2 border-brand-primary bg-surface px-5 py-3 text-center text-base font-bold text-brand-primary no-underline hover:bg-brand-primary hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
              href={`tel:${phone}`}
              data-analytics-event="phone_click"
              onClick={closeMenu}
            >
              Call {phoneDisplay}
            </a>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-control border-2 border-brand-primary bg-brand-primary px-5 py-3 text-center text-base font-bold text-white no-underline hover:border-brand-secondary hover:bg-brand-secondary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
              href={quoteHref}
              data-analytics-event="quote_click"
              onClick={() => {
                shouldRestoreFocus.current = false;
                closeMenu();
              }}
            >
              {quoteLabel}
            </Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}
