"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import {
  ADDRESS,
  HOURS,
  PHONE,
  PHONE_DISPLAY,
  SERVICES,
  ZONE,
} from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const terrainOptions = [
  "Standard",
  "En pente",
  "Grande hauteur",
  "Difficile d'accès",
  "Autre",
];

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 1200);
  }

  return (
    <section id="contact" className="bg-blanc py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <p className="overline-tag text-[var(--vert-clair)]">CONTACT</p>
          <h2 className="heading-2 mt-4 font-display text-ardoise">
            Parlons de votre projet
          </h2>
          <p className="mt-4 font-display font-light leading-relaxed text-ardoise-soft">
            Une question, un terrain particulier ou un devis — écrivez-nous ou
            appelez directement. Réponse rapide à Annecy et en Haute-Savoie.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              { icon: "📞", label: "Téléphone", value: PHONE_DISPLAY },
              { icon: "📍", label: "Adresse", value: ADDRESS },
              { icon: "🗺️", label: "Zone", value: ZONE },
              { icon: "🕐", label: "Horaires", value: HOURS },
            ].map((item) => (
              <div key={item.label} className="flex gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-pierre text-lg">
                  {item.icon}
                </span>
                <div>
                  <p className="overline-tag text-muted">{item.label}</p>
                  <p className="font-display text-sm font-semibold text-ardoise">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative mt-10 h-48 w-full overflow-hidden rounded-xl md:h-56">
            <Image
              src={IMAGES.camionnette.src}
              alt={IMAGES.camionnette.alt}
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-ardoise/25 to-transparent"
              aria-hidden
            />
          </div>

          <div className="relative mt-12 overflow-hidden rounded-xl bg-ardoise p-8 text-white">
            <div
              className="pointer-events-none absolute -right-1/4 -top-1/3 h-[120%] w-[120%] rounded-full opacity-25"
              style={{
                background:
                  "radial-gradient(circle, var(--vert) 0%, transparent 65%)",
              }}
            />
            <div className="relative">
              <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                Appelez directement
              </h3>
              <p className="mt-2 font-display text-sm font-light text-white/55">
                Devis gratuit · Réponse rapide
              </p>
              <a
                href={`tel:${PHONE}`}
                className="mt-4 block font-display text-[clamp(1.8rem,4vw,2.5rem)] font-extrabold text-[var(--vert-accent)]"
              >
                {PHONE_DISPLAY}
              </a>
              <a
                href={`tel:${PHONE}`}
                className="mt-6 inline-flex rounded-lg bg-[var(--vert-clair)] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[var(--vert-alpin)]"
              >
                Appeler maintenant →
              </a>
              <div className="mt-6 rounded-md bg-white/[0.04] p-4">
                <p className="font-serif text-sm italic leading-relaxed text-white/60">
                  ⛰️ Terrain difficile ou en pente ? Appelez-nous en premier.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-[var(--vert-pale)] bg-[var(--vert-pale)] p-6 text-[var(--vert-alpin)]"
              style={{ borderLeftWidth: 4, borderLeftColor: "var(--vert-clair)" }}
            >
              <p className="font-display font-bold">
                ✓ Message envoyé ! Nous vous contactons rapidement.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className={`space-y-4 ${status === "loading" ? "opacity-70" : ""}`}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                    Prénom
                  </label>
                  <input
                    name="firstName"
                    required
                    className="w-full rounded-md border border-pierre-dark bg-pierre px-3 py-2.5 font-display outline-none transition-colors focus:border-[var(--vert-clair)]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                    Nom
                  </label>
                  <input
                    name="lastName"
                    required
                    className="w-full rounded-md border border-pierre-dark bg-pierre px-3 py-2.5 font-display outline-none transition-colors focus:border-[var(--vert-clair)]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Téléphone
                </label>
                <input
                  name="phone"
                  type="tel"
                  className="w-full rounded-md border border-pierre-dark bg-pierre px-3 py-2.5 font-display outline-none transition-colors focus:border-[var(--vert-clair)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-md border border-pierre-dark bg-pierre px-3 py-2.5 font-display outline-none transition-colors focus:border-[var(--vert-clair)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Prestation
                </label>
                <select
                  name="service"
                  required
                  className="w-full rounded-md border border-pierre-dark bg-pierre px-3 py-2.5 font-display outline-none transition-colors focus:border-[var(--vert-clair)]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Type de terrain
                </label>
                <select
                  name="terrain"
                  required
                  className="w-full rounded-md border border-pierre-dark bg-pierre px-3 py-2.5 font-display outline-none transition-colors focus:border-[var(--vert-clair)]"
                >
                  {terrainOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Décrivez votre projet ou terrain
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-y rounded-md border border-pierre-dark bg-pierre px-3 py-2.5 font-display outline-none transition-colors focus:border-[var(--vert-clair)]"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-ardoise py-4 font-display text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-ardoise-mid disabled:cursor-wait"
              >
                {status === "loading" ? (
                  <>
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                      aria-hidden
                    />
                    Envoi en cours...
                  </>
                ) : (
                  "ENVOYER MA DEMANDE"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
