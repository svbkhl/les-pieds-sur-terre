import { ADDRESS, GOOGLE_SCORE, PHONE_DISPLAY } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-ardoise py-14 text-white">
      <div className="mx-auto flex max-w-7xl flex-col flex-wrap gap-10 px-5 md:flex-row md:justify-between md:px-8 lg:flex-nowrap">
        <div className="max-w-sm">
          <p className="font-display text-xl font-bold text-white">Les Pieds</p>
          <p className="font-serif text-xl italic text-[var(--vert-accent)]">
            sur Terre
          </p>
          <p className="mt-2 font-lato text-sm font-light text-white/40">
            Paysagiste · Annecy
          </p>
        </div>
        <div>
          <p className="overline-tag mb-3 text-white/45">Navigation</p>
          <ul className="space-y-2 font-display text-sm font-medium">
            <li>
              <a href="#about" className="text-white/80 hover:text-white">
                À propos
              </a>
            </li>
            <li>
              <a href="#services" className="text-white/80 hover:text-white">
                Services
              </a>
            </li>
            <li>
              <a href="#reviews" className="text-white/80 hover:text-white">
                Avis
              </a>
            </li>
            <li>
              <a href="#contact" className="text-white/80 hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="overline-tag mb-3 text-white/45">Coordonnées</p>
          <p className="font-display text-sm text-white/75">{ADDRESS}</p>
          <a
            href="tel:0615745860"
            className="mt-2 inline-block font-display text-sm font-semibold text-[var(--vert-accent)] hover:underline"
          >
            {PHONE_DISPLAY}
          </a>
          <p className="mt-3 font-display text-sm text-white/60">
            {GOOGLE_SCORE} Google ⭐
          </p>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-8 text-center md:px-8 md:text-left">
        <p className="font-display text-xs text-white/35">
          © {new Date().getFullYear()} Les Pieds sur Terre · Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
