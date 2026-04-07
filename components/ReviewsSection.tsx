"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GOOGLE_SCORE, REVIEWS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const gallery = [
  IMAGES.tailleHaieGrandeHauteur,
  IMAGES.haieManicuree,
  IMAGES.camionnette,
] as const;

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-ardoise py-20 md:py-28">
      {/* Cross pattern */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        aria-hidden
      >
        <defs>
          <pattern id="crosses" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M12 4v16M4 12h16"
              stroke="var(--vert-accent)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#crosses)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="overline-tag text-[var(--vert-accent)]">AVIS</p>
          <h2 className="heading-2 mt-4 font-display text-white">
            Ils nous font confiance
          </h2>
          <p className="mt-4 font-display font-light text-white/50">
            Des retours authentiques de clients à Annecy et alentours.
          </p>
          <div className="mx-auto mt-8 max-w-md rounded-xl border border-white/10 bg-white/[0.07] px-6 py-5">
            <div className="text-lg text-or">★★★★★</div>
            <p className="mt-2 font-display text-lg font-bold text-white">
              {GOOGLE_SCORE} · 2 avis vérifiés
            </p>
            <p className="mt-3 font-serif text-sm italic text-white/40">
              Seulement 2 avis, mais 5/5 — l&apos;expérience parle.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-2 md:gap-3">
          {gallery.map((img) => (
            <div
              key={img.src}
              className="relative aspect-[4/3] overflow-hidden rounded-lg"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 33vw, 300px"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {REVIEWS.map((r) => (
            <motion.article
              key={r.name}
              whileHover={{ y: -3, borderColor: "rgba(106, 184, 122, 0.35)" }}
              className="relative rounded-xl border border-white/10 bg-white/[0.05] p-8 transition-colors"
            >
              <span
                className="pointer-events-none absolute left-6 top-4 font-serif text-7xl leading-none text-[var(--vert-accent)] opacity-40"
                aria-hidden
              >
                &ldquo;
              </span>
              <p className="relative z-[1] pt-8 font-serif text-[1.05rem] italic leading-[1.7] text-white/75">
                {r.text}
              </p>
              <div className="my-6 h-px w-full bg-white/10" />
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--vert-clair)] font-display text-sm font-bold text-white">
                  {r.initials}
                </span>
                <div>
                  <p className="font-display font-semibold text-white">{r.name}</p>
                  <p className="text-sm text-white/35">{r.date}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
