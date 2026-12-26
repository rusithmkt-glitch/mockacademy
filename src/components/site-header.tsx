"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { signOut } from "@/lib/auth/actions";
import type { Viewer } from "@/lib/auth/session";
import type { HeaderNav, HeaderNavCategory } from "@/data/nav-catalog";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/mock-exams", label: "Mock exams" },
  { href: "/learning", label: "Learning" },
  { href: "/dashboard", label: "Dashboard" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * A flyout panel that animates in with GSAP on mount. Used for the second and
 * third cascade levels, which mount only while their parent row is hovered.
 */
function FlyoutPanel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { autoAlpha: 1, x: 0 });
      return;
    }
    gsap.fromTo(
      el,
      { autoAlpha: 0, x: -6 },
      { autoAlpha: 1, x: 0, duration: 0.16, ease: "power2.out" },
    );
  }, []);

  return (
    <div ref={ref} style={{ visibility: "hidden" }} className={className}>
      {children}
    </div>
  );
}

/**
 * Desktop hover cascade for a primary nav item: the trigger opens a panel of
 * discipline categories; hovering a category flies out its certification
 * families; hovering a family flies out its papers. Keyboard focus opens the
 * first level and Escape closes everything. Never renders in the mobile menu.
 */
function NavDropdown({
  item,
  categories,
  footer,
  pathname,
}: {
  item: { href: string; label: string };
  categories: HeaderNavCategory[];
  footer: { href: string; label: string };
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [openFamily, setOpenFamily] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const active = isActive(pathname, item.href);

  function clearCloseTimer() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openPanel() {
    clearCloseTimer();
    setOpen(true);
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      setOpenCategory(null);
      setOpenFamily(null);
    }, 120);
  }

  function enterCategory(category: string) {
    setOpenCategory(category);
    setOpenFamily(null);
  }

  function leaveCategory() {
    setOpenCategory(null);
    setOpenFamily(null);
  }

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      gsap.set(panel, { autoAlpha: open ? 1 : 0, y: 0 });
    } else if (open) {
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: -6 },
        { autoAlpha: 1, y: 0, duration: 0.18, ease: "power2.out" },
      );
    } else {
      gsap.to(panel, { autoAlpha: 0, y: -6, duration: 0.14, ease: "power2.in" });
    }
    gsap.to(chevronRef.current, {
      rotate: open ? 180 : 0,
      duration: reduceMotion ? 0 : 0.18,
      ease: "power2.out",
    });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setOpenCategory(null);
        setOpenFamily(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => clearCloseTimer, []);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openPanel}
      onMouseLeave={scheduleClose}
      onFocus={openPanel}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
          setOpenCategory(null);
          setOpenFamily(null);
        }
      }}
    >
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        aria-haspopup="true"
        aria-expanded={open}
        className={cn(
          "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
          active
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
      >
        {item.label}
        <ChevronDown ref={chevronRef} className="size-3.5" aria-hidden="true" />
      </Link>
      {/* The wrapper keeps its layout box while the panel is hidden, so it
          must not catch the pointer until the panel is actually open. */}
      <div
        className={cn(
          "absolute left-0 top-full z-50 pt-2.5",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          ref={panelRef}
          style={{ visibility: "hidden" }}
          className="w-[15rem] rounded-2xl border border-border bg-card p-2 shadow-soft"
        >
          {categories.map((category) => (
            <div
              key={category.category}
              className="relative"
              onMouseEnter={() => enterCategory(category.category)}
              onMouseLeave={leaveCategory}
            >
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {category.category}
                <ChevronRight
                  className="size-3.5 text-muted-foreground"
                  aria-hidden="true"
                />
              </button>
              {openCategory === category.category ? (
                <div className="absolute left-full top-0 z-10 pl-2">
                  <FlyoutPanel className="w-[13rem] rounded-2xl border border-border bg-card p-2 shadow-soft">
                    {category.families.map((family) => (
                      <div
                        key={family.family}
                        className="relative"
                        onMouseEnter={() => setOpenFamily(family.family)}
                        onMouseLeave={() => setOpenFamily(null)}
                      >
                        <button
                          type="button"
                          className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
                        >
                          {family.family}
                          <ChevronRight
                            className="size-3.5 text-muted-foreground"
                            aria-hidden="true"
                          />
                        </button>
                        {openFamily === family.family ? (
                          <div className="absolute left-full top-0 z-10 pl-2">
                            <FlyoutPanel className="max-h-[70vh] w-[22rem] overflow-y-auto rounded-2xl border border-border bg-card p-2 shadow-soft">
                              {family.links.map((link) => (
                                <Link
                                  key={link.href}
                                  href={link.href}
                                  className={cn(
                                    "block rounded-xl px-3.5 py-2.5 transition-colors",
                                    isActive(pathname, link.href)
                                      ? "bg-accent"
                                      : "hover:bg-muted",
                                  )}
                                >
                                  <span className="block text-sm font-medium leading-snug text-foreground">
                                    {link.title}
                                  </span>
                                  <span className="mt-0.5 block text-xs text-muted-foreground">
                                    {link.meta}
                                  </span>
                                </Link>
                              ))}
                            </FlyoutPanel>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </FlyoutPanel>
                </div>
              ) : null}
            </div>
          ))}
          <div className="mt-1 border-t border-border/70 pt-1">
            <Link
              href={footer.href}
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {footer.label}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function initials(viewer: Viewer) {
  return (
    [viewer.firstName, viewer.lastName]
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase())
      .join("") ||
    viewer.email.slice(0, 1).toUpperCase() ||
    "S"
  );
}

export function SiteHeader({
  viewer,
  nav,
}: {
  viewer?: Viewer | null;
  nav?: HeaderNav;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              const categories =
                item.href === "/mock-exams"
                  ? nav?.exams
                  : item.href === "/learning"
                    ? nav?.courses
                    : undefined;

              if (categories?.length) {
                return (
                  <NavDropdown
                    key={item.href}
                    item={item}
                    categories={categories}
                    pathname={pathname}
                    footer={{
                      href: item.href,
                      label:
                        item.href === "/mock-exams"
                          ? "Browse all mock exams"
                          : "Browse all courses",
                    }}
                  />
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            {viewer?.isAdmin ? (
              <Link
                href="/admin"
                aria-current={isActive(pathname, "/admin") ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive(pathname, "/admin")
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                Admin
              </Link>
            ) : null}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {viewer ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1.5 text-[0.8rem] font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-navy text-[0.6rem] font-semibold text-white">
                  {initials(viewer)}
                </span>
                <span className="max-w-[9rem] truncate">
                  {viewer.firstName || "Dashboard"}
                </span>
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Log out"
                  title="Log out"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                Log in
              </Link>
              <Link
                href="/mock-exams"
                className={buttonVariants({
                  size: "cta",
                  className: "h-9 px-4 text-[0.8rem]",
                })}
              >
                Start free mock
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background/98 px-5 pb-6 pt-3 shadow-soft lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-xl px-4 py-3 text-[0.95rem] font-medium transition-colors",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            {viewer?.isAdmin ? (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-[0.95rem] font-medium text-foreground transition-colors hover:bg-muted"
              >
                <ShieldCheck className="size-4" aria-hidden="true" />
                Admin
              </Link>
            ) : null}
            {viewer ? (
              <form action={signOut} className="mt-1">
                <button
                  type="submit"
                  className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-[0.95rem] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Log out
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-[0.95rem] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                Log in
              </Link>
            )}
          </nav>
          <Link
            href="/mock-exams"
            onClick={() => setOpen(false)}
            className={buttonVariants({
              size: "cta",
              className: "mt-3 w-full",
            })}
          >
            {viewer ? "Start a mock exam" : "Start free mock exam"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </header>
  );
}
