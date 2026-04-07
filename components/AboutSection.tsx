"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp } from "@/lib/animations";
import { GOOGLE_COUNT, GOOGLE_SCORE, VALUES, ZONE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export function AboutSection() {
  return (
    <section id="about" className="bg-blanc py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 md:grid-cols-[1.1fr_1fr] md:gap-16 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
            hidden: {},
          }}
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="overline-tag text-[var(--vert-clair)]"
          >
            À PROPOS
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="heading-2 mt-4 font-display text-ardoise"
          >
            Un paysagiste qui n&apos;a pas peur des défis
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-6 font-display text-lg font-light leading-relaxed text-ardoise-soft"
          >
            Nous intervenons là où d&apos;autres paysagistes renoncent : pentes
            raides, accès complexes, grandes hauteurs. Une approche technique et
            terrain, pour un résultat fiable.
          </motion.p>
          <motion.p
            variants={fadeUp}
            custom={3}
            className="mt-4 font-display font-normal leading-relaxed text-ardoise-soft"
          >
            Relation simple et conviviale, exigence sur le rendu, et respect des
            délais annoncés — chaque chantier compte.
          </motion.p>
          <motion.div variants={fadeUp} custom={4} className="mt-8">
            <span className="inline-flex rounded-full bg-[var(--vert-pale)] px-4 py-2 text-sm font-semibold text-[var(--vert-alpin)]">
              📍 {ZONE} · 74000
            </span>
          </motion.div>
          <motion.div
            variants={fadeUp}
            custom={5}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {VALUES.map((v) => (
              <div
                key={v.label}
                className="flex items-center gap-3 rounded-md bg-pierre p-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--vert-pale)] text-sm">
                  {v.icon}
                </span>
                <span className="font-display text-sm font-medium text-ardoise">
                  {v.label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={6}
            className="mt-10 grid grid-cols-2 gap-3"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={IMAGES.haieManicuree.src}
                alt={IMAGES.haieManicuree.alt}
                fill
                sizes="(max-width: 768px) 45vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={IMAGES.clientPoigneeMain.src}
                alt={IMAGES.clientPoigneeMain.alt}
                fill
                sizes="(max-width: 768px) 45vw, 400px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col overflow-hidden rounded-xl bg-ardoise text-white"
        >
          <div className="relative h-52 w-full shrink-0 md:h-64">
            <Image
              src={IMAGES.interventionPenteLac.src}
              alt={IMAGES.interventionPenteLac.alt}
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ardoise from-20% to-transparent"
              aria-hidden
            />
          </div>
          <div className="relative p-8 md:p-10">
          <div
            className="pointer-events-none absolute -bottom-1/3 -left-1/3 h-3/4 w-3/4 rounded-full opacity-30"
            style={{
              background:
                "radial-gradient(circle, var(--vert) 0%, transparent 70%)",
            }}
          />
          <div className="relative">
            <div className="text-5xl">⛰️</div>
            <p className="mt-6 font-serif text-xl italic leading-relaxed text-white/85 md:text-2xl">
              &ldquo;Là où d&apos;autres s&apos;arrêtent, nous commençons.&rdquo;
            </p>
            <div className="my-8 h-px w-full bg-white/15" />
            <ul className="space-y-4 text-sm md:text-base">
              <li className="flex gap-3">
                <span className="text-[var(--vert-accent)]">✓</span>
                <span className="text-white/70">
                  Intervention sur terrains en pente et grande hauteur
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-[var(--vert-accent)]">✓</span>
                <span className="text-white/70">
                  Travail propre, chantier laissé impeccable
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-[var(--vert-accent)]">✓</span>
                <span className="text-white/70">
                  Professionnel sympathique et à l&apos;écoute
                </span>
              </li>
            </ul>
            <div className="mt-10 flex items-center gap-2 text-or">
              <span className="text-lg">★★★★★</span>
              <span className="font-display text-sm font-semibold text-white/80">
                {GOOGLE_SCORE} · {GOOGLE_COUNT}
              </span>
            </div>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
