"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_SECTIONS, PHONE_DISPLAY } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      {
        rootMargin: "-38% 0px -38% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const linkClass = (sectionId: string) =>
    `text-[15px] font-semibold transition-colors ${
      active === sectionId ? "text-[var(--vert-accent)]" : "text-white/90 hover:text-white"
    }`;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[rgba(44,46,43,0.96)] shadow-sm backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link href="#hero" className="group flex flex-col leading-tight">
            <span className="font-display text-lg font-bold text-white md:text-xl">
              Les Pieds
            </span>
            <span className="font-serif text-base italic text-[var(--vert-accent)] md:text-lg">
              sur Terre
            </span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            <span className="rounded-full bg-[var(--vert-pale)] px-3 py-1 text-xs font-semibold text-[var(--vert-alpin)]">
              📍 Annecy
            </span>
          </div>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={linkClass(s.id)}>
                {s.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="rounded-lg bg-[var(--vert-clair)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--vert-alpin)]"
            >
              Devis gratuit
            </a>
          </div>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ardoise lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex h-full flex-col px-6 py-8">
              <div className="flex justify-end">
                <button
                  type="button"
                  aria-label="Fermer"
                  className="text-2xl font-bold text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  ×
                </button>
              </div>
              <div className="mt-8 flex flex-1 flex-col gap-6">
                {NAV_SECTIONS.map((s, i) => (
                  <motion.a
                    key={s.id}
                    href={`#${s.id}`}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="font-display text-3xl font-bold text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {s.label}
                  </motion.a>
                ))}
                <motion.a
                  href={`tel:0615745860`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="mt-4 font-display text-xl font-semibold text-[var(--vert-accent)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {PHONE_DISPLAY}
                </motion.a>
                <motion.a
                  href="#contact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.42 }}
                  className="mt-4 rounded-lg bg-[var(--vert-clair)] px-6 py-4 text-center font-display text-lg font-bold text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  Devis gratuit
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
