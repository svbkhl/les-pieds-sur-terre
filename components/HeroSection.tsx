"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { fadeRight } from "@/lib/animations";
import { GOOGLE_SCORE, PHONE_DISPLAY, STATS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const wordDelay = 0.08;

export function HeroSection() {
  const line1 = ["L'expertise"];
  const line2 = ["des", "terrains"];
  const line3 = ["exigeants."];

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-ardoise pt-24 text-white"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={IMAGES.heroAccueil.src}
          alt={IMAGES.heroAccueil.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        className="absolute inset-0 z-[1] bg-ardoise/78"
        aria-hidden
      />
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-br from-ardoise/95 via-ardoise/55 to-[#1a1c1a]/90"
        aria-hidden
      />

      {/* Diamond texture */}
      <svg
        className="pointer-events-none absolute inset-0 z-[2] h-full w-full opacity-[0.04]"
        aria-hidden
      >
        <defs>
          <pattern
            id="diamonds"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path
              d="M0 20 L20 0 L40 20 L20 40 Z"
              fill="none"
              stroke="var(--vert-clair)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diamonds)" />
      </svg>

      {/* Radial gradient bottom-left */}
      <div
        className="pointer-events-none absolute -bottom-1/4 -left-1/4 z-[2] h-[85%] w-[85%] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, var(--vert) 0%, transparent 65%)",
        }}
      />

      {/* Diagonal line */}
      <div
        className="pointer-events-none absolute -left-[20%] top-1/2 z-[2] h-[140%] w-[1px] origin-top -rotate-[35deg] bg-[rgba(106,184,122,0.15)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 pb-28 pt-10 md:grid-cols-2 md:gap-16 md:px-8 lg:pt-16">
        <div>
          <motion.p
            className="overline-tag mb-6 text-[var(--vert-accent)]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            PAYSAGISTE À ANNECY
          </motion.p>

          <h1 className="heading-1 font-display text-white">
            <span className="block overflow-hidden">
              {line1.map((w, i) => (
                <motion.span
                  key={w}
                  className="inline-block pr-2"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * wordDelay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="mt-1 block overflow-hidden">
              {line2.map((w, i) => (
                <motion.span
                  key={w}
                  className="inline-block pr-3"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: (line1.length + i) * wordDelay,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="mt-1 block overflow-hidden">
              {line3.map((w, i) => (
                <motion.span
                  key={w}
                  className="font-serif italic text-[var(--vert-accent)]"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: (line1.length + line2.length + i) * wordDelay,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {w}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-xl font-display text-base font-normal leading-relaxed text-white/75 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
          >
            Taille de haies, entretien de jardins et aménagement paysager à Annecy.
            Spécialisé dans les terrains en pente et les chantiers techniques que
            d&apos;autres refusent.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--vert-clair)] px-8 py-3.5 font-display text-base font-bold text-white transition-colors hover:bg-[var(--vert-alpin)]"
            >
              Demander un devis
            </Link>
            <a
              href="tel:0615745860"
              className="inline-flex items-center justify-center rounded-lg border border-white/40 px-8 py-3.5 font-display text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              {PHONE_DISPLAY}
            </a>
          </motion.div>
        </div>

        <div className="relative flex flex-col gap-6 md:pt-8">
          <motion.div
            custom={0}
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="relative h-[200px] w-full overflow-hidden rounded-xl border border-white/10 md:h-[240px]"
          >
            <Image
              src={IMAGES.camionnette.src}
              alt={IMAGES.camionnette.alt}
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            custom={1}
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="rounded-xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm md:p-8"
          >
            <div className="text-3xl">⛰️</div>
            <p className="mt-4 font-display text-lg font-semibold text-white">
              Terrains difficiles ?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Pentes, grandes hauteurs, zones complexes — c&apos;est notre spécialité.
            </p>
            <div className="my-5 h-px w-full bg-white/15" />
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-[var(--vert-accent)]">✓</span>{" "}
                <span className="text-white/85">Sécurisé</span>
              </li>
              <li>
                <span className="text-[var(--vert-accent)]">✓</span>{" "}
                <span className="text-white/85">Précis</span>
              </li>
              <li>
                <span className="text-[var(--vert-accent)]">✓</span>{" "}
                <span className="text-white/85">Résultat impeccable</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            custom={2}
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="relative ml-0 rounded-[10px] bg-[var(--vert)] p-5 md:ml-12"
          >
            <p className="font-display text-lg font-bold text-white">
              ⭐ {GOOGLE_SCORE} sur Google
            </p>
            <p className="mt-1 text-sm text-white/60">2 avis vérifiés</p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-white/[0.04]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-6 text-center sm:grid-cols-3 md:px-8">
          <div>
            <p className="font-display text-2xl font-extrabold text-white">{STATS[0].value}</p>
            <p className="text-sm text-white/55">{STATS[0].label}</p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-white">
              Annecy {STATS[2].value}
            </p>
            <p className="text-sm text-white/55">{STATS[2].label}</p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-white">{STATS[1].value}</p>
            <p className="text-sm text-white/55">{STATS[1].label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
