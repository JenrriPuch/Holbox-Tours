"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/tours", label: "Tours" },
  { href: "/transportes", label: "Transportes" },
  { href: "/paquetes", label: "Paquetes" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-pure-white text-deep-ocean shadow-sm"
            : "bg-gradient-to-b from-deep-ocean/80 to-transparent text-pure-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <Image
              src="/logo.jpeg"
              alt="Holbox Tours"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full bg-pure-white object-contain p-0.5 shadow-sm"
            />
            <span className="font-display text-xl tracking-wide">
              Holbox Tours
            </span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isScrolled
                    ? "text-deep-ocean hover:text-vibrant-turquoise"
                    : "text-pure-white/95 hover:text-light-secondary-container"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reservar"
              className="rounded-full bg-vibrant-turquoise px-5 py-2.5 text-sm font-semibold text-pure-white shadow-sm transition hover:brightness-95"
            >
              Reservar
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Abrir menú de navegación"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition md:hidden ${
              isScrolled
                ? "text-deep-ocean hover:bg-light-surface-container-low"
                : "text-pure-white hover:bg-pure-white/15"
            }`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Backdrop móvil */}
      <div
        aria-hidden="true"
        onClick={() => setIsDrawerOpen(false)}
        className={`fixed inset-0 z-50 bg-deep-ocean/50 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
          isDrawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Menú lateral móvil (drawer) */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Menú móvil"
        className={`fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col bg-pure-white text-deep-ocean shadow-2xl transition-transform duration-300 md:hidden ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-light-outline-variant/60 px-5">
          <Link
            href="/"
            onClick={() => setIsDrawerOpen(false)}
            className="inline-flex items-center gap-2.5"
          >
            <Image
              src="/logo.jpeg"
              alt="Holbox Tours"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-contain"
            />
            <span className="font-display text-lg text-deep-ocean">
              Holbox Tours
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Cerrar menú de navegación"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-deep-ocean transition hover:bg-light-surface-container-low"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Navegación móvil"
          className="flex flex-1 flex-col gap-1 p-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsDrawerOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-medium text-deep-ocean transition hover:bg-light-surface-container-low hover:text-vibrant-turquoise"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-4 pt-4 border-t border-light-outline-variant/60">
            <Link
              href="/reservar"
              onClick={() => setIsDrawerOpen(false)}
              className="block w-full rounded-full bg-vibrant-turquoise px-5 py-3 text-center text-sm font-semibold text-pure-white shadow-sm transition hover:brightness-95"
            >
              Reservar
            </Link>
          </div>
        </nav>

        <div className="border-t border-light-outline-variant/60 px-5 py-4 text-xs text-light-on-surface-variant">
          Isla Holbox, Quintana Roo, México
        </div>
      </aside>
    </>
  );
}
