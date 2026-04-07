"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PHONE, SERVICES } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const featured = SERVICES.find((s) => s.featured)!;
const listServices = SERVICES.filter((s) => !s.featured);

const checklist = [
  "Équipement adapté",
  "Grande hauteur",
  "Évacuation comprise",
  "Résultat impeccable",
];

export function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="services" className="bg-neige py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="overline-tag text-[var(--vert-clair)]">SERVICES</p>
            <h2 className="heading-2 mt-3 font-display text-ardoise">
              Ce que nous faisons
            </h2>
            <p className="mt-4 max-w-2xl font-display font-light text-ardoise-soft">
              De la taille de haies aux terrains les plus exigeants — une prise en
              charge complète à Annecy et en Haute-Savoie.
            </p>
          </div>
          <Link
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[var(--vert-clair)] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[var(--vert-alpin)]"
          >
            Devis gratuit →
          </Link>
        </div>

        {/* Featured */}
        <div className="mt-12 grid gap-8 rounded-xl bg-ardoise p-6 md:grid-cols-2 md:p-10">
          <div>
            <span className="inline-flex rounded-full bg-[var(--vert-clair)] px-4 py-1.5 text-xs font-bold text-white">
              ⭐ Service phare · {featured.badge}
            </span>
            <h3 className="mt-6 font-display text-2xl font-bold text-white md:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-4 font-display font-light leading-relaxed text-white/65">
              {featured.description}
            </p>
            <a
              href={`tel:${PHONE}`}
              className="mt-8 inline-flex rounded-lg bg-[var(--vert-clair)] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[var(--vert-alpin)]"
            >
              Nous appeler
            </a>
          </div>
          <div className="flex flex-col gap-6">
            <div className="relative h-52 w-full overflow-hidden rounded-lg md:h-64">
              <Image
                src={IMAGES.tailleHaieGrandeHauteur.src}
                alt={IMAGES.tailleHaieGrandeHauteur.alt}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ardoise/80 to-transparent"
                aria-hidden
              />
            </div>
            <div>
              <p className="overline-tag mb-4 text-white/50">Inclus</p>
              <ul className="space-y-3">
                {checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-display text-white/90"
                  >
                    <span className="text-[var(--vert-accent)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="mt-4 divide-y divide-pierre-dark border-t border-pierre-dark">
          {listServices.map((s) => (
            <div
              key={s.id}
              className="group transition-colors duration-200 hover:bg-pierre"
              onMouseEnter={() => setOpenId(s.id)}
              onMouseLeave={() => setOpenId(null)}
            >
              <div className="flex gap-4 py-6 md:gap-8">
                <span className="w-14 shrink-0 pt-1 font-display text-2xl font-extrabold text-pierre-dark transition-colors group-hover:text-[var(--vert-clair)]">
                  {s.number}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-xl font-bold text-ardoise">
                      {s.title}
                    </h3>
                    {s.badge && (
                      <span className="rounded-full bg-[var(--vert-pale)] px-3 py-0.5 text-xs font-semibold text-[var(--vert-alpin)]">
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {openId === s.id && (
                      <motion.div
                        key="desc"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 font-display text-sm font-light leading-relaxed text-muted md:text-base">
                          {s.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="flex shrink-0 items-start gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-pierre text-xl transition-colors group-hover:bg-[var(--vert-pale)]">
                    {s.icon}
                  </span>
                  <span className="hidden pt-3 text-[var(--vert-clair)] opacity-0 transition-opacity group-hover:opacity-100 md:inline">
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg bg-[var(--vert-pale)] p-6 md:flex md:items-center md:justify-between md:p-8">
          <div>
            <p className="font-display text-lg font-bold text-[var(--vert-alpin)] md:text-xl">
              Un terrain difficile ? Parlons-en.
            </p>
            <p className="mt-2 font-display text-sm text-ardoise-soft">
              Décrivez votre situation — nous vous répondons rapidement.
            </p>
          </div>
          <a
            href={`tel:${PHONE}`}
            className="mt-4 inline-flex rounded-lg bg-[var(--vert-clair)] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[var(--vert-alpin)] md:mt-0"
          >
            Appeler directement
          </a>
        </div>
      </div>
    </section>
  );
}
