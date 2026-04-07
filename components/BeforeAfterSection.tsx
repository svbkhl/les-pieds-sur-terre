"use client";

import { motion } from "framer-motion";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { IMAGES } from "@/lib/images";

export function BeforeAfterSection() {
  return (
    <section
      className="border-y border-pierre-dark bg-neige py-16 md:py-20"
      aria-labelledby="avant-apres-heading"
    >
      <div className="mx-auto max-w-[min(100%,3840px)] px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center md:mb-10"
        >
          <p className="overline-tag text-[var(--vert-clair)]">RÉALISATION</p>
          <h2
            id="avant-apres-heading"
            className="heading-2 mt-3 font-display text-ardoise"
          >
            Avant / Après
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-display text-sm font-light text-ardoise-soft md:text-base">
            Faites glisser le curseur pour comparer l&apos;état initial et le
            résultat après notre intervention.
          </p>
        </motion.div>

        <BeforeAfterSlider
          before={IMAGES.avantJardin}
          after={IMAGES.apresJardin}
        />
      </div>
    </section>
  );
}
