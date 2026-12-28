import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-deep-ocean text-pure-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="inline-flex items-center gap-2 font-display text-sm tracking-wide text-pure-white">
          <MapPin className="h-4 w-4 shrink-0 text-vibrant-turquoise" />
          <span>Holbox Tours • Isla Holbox, Quintana Roo, México</span>
        </p>
        <p className="text-xs text-pure-white/80">
          © 2026 Holbox Tours. Operadores locales certificados.
        </p>
      </div>
    </footer>
  );
}
