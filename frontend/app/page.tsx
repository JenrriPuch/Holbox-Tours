import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Compass,
  Sparkles,
  Users,
  Waves,
} from "lucide-react";

interface PopularTour {
  id: string;
  slug: string;
  name: string;
  badge: string;
  duration: string;
  description: string;
  basePriceMxn: number;
  bookingsCount: number;
  imageUrl?: string;
  gradientClass: string;
  icon: "waves" | "compass" | "sparkles";
}

// Datos de ejemplo ordenados por número de reservas.
// Más adelante se puede reemplazar por un fetch al backend en NestJS.
const popularTours: PopularTour[] = [
  {
    id: "tour-tiburon-ballena",
    slug: "nado-tiburon-ballena",
    name: "Nado con Tiburón Ballena",
    badge: "Más reservado",
    duration: "6 horas",
    description:
      "Aventura guiada en lancha rápida con equipo de snorkel, chaleco, guía certificado y ceviche fresco en playa.",
    basePriceMxn: 2800,
    bookingsCount: 142,
    gradientClass: "from-deep-ocean via-[#0c6b7e] to-vibrant-turquoise",
    icon: "waves",
  },
  {
    id: "tour-3-islas",
    slug: "tour-clasico-3-islas",
    name: "Tour Clásico 3 Islas",
    badge: "Top 2",
    duration: "4.5 horas",
    description:
      "Recorrido por Isla de la Pasión, Ojo de Agua Yalahau y Punta Mosquito con avistamiento de flamencos.",
    basePriceMxn: 1150,
    bookingsCount: 98,
    gradientClass: "from-[#0a5b6c] via-vibrant-turquoise/90 to-[#48cae4]",
    icon: "compass",
  },
  {
    id: "tour-bioluminiscencia",
    slug: "bioluminiscencia-nocturna",
    name: "Bioluminiscencia Nocturna",
    badge: "Top 3",
    duration: "2.5 horas",
    description:
      "Experiencia nocturna en las aguas tranquilas de Punta Cocos para observar el brillo natural del plancton.",
    basePriceMxn: 950,
    bookingsCount: 76,
    gradientClass: "from-[#073440] via-deep-ocean to-[#0096c7]",
    icon: "sparkles",
  },
];

function formatPriceMxn(amount: number) {
  return `$${amount.toLocaleString("es-MX")} MXN`;
}

function TourPlaceholderIcon({ icon }: { icon: PopularTour["icon"] }) {
  const iconClass = "h-12 w-12 text-pure-white/75 transition-transform duration-300 group-hover:scale-110";

  if (icon === "waves") return <Waves className={iconClass} />;
  if (icon === "sparkles") return <Sparkles className={iconClass} />;
  return <Compass className={iconClass} />;
}

export default function Home() {
  return (
    <div className="bg-pure-white">
      {/* Hero con Banner Difuminado */}
      <section
        id="inicio"
        className="relative flex min-h-[580px] w-full items-center overflow-hidden md:min-h-[660px]"
      >
        <Image
          src="/Banner.jpeg"
          alt="Vista aérea de las playas turquesas de Isla Holbox"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Degradado oscuro horizontal izquierdo para legibilidad */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-ocean/85 via-deep-ocean/50 to-transparent"
        />

        {/* Degradado suave inferior hacia blanco puro */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-pure-white via-pure-white/75 to-transparent md:h-48"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 md:pb-32 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl leading-tight tracking-tight text-pure-white drop-shadow-xs sm:text-5xl md:text-6xl">
              Descubre la magia de Isla Holbox
            </h1>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-pure-white/90 sm:text-lg md:text-xl">
              Tours exclusivos, traslados seguros y paquetes a tu medida
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#tours-populares"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-vibrant-turquoise px-7 py-3.5 text-sm font-semibold text-pure-white shadow-md transition hover:brightness-95 sm:text-base"
              >
                Ver Tours
                <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                href="/transportes"
                className="inline-flex items-center justify-center rounded-full border-2 border-pure-white bg-pure-white/10 px-7 py-3.5 text-sm font-semibold text-pure-white backdrop-blur-xs transition hover:bg-pure-white hover:text-deep-ocean sm:text-base"
              >
                Cotizar Transporte
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Tours más populares */}
      <section
        id="tours-populares"
        className="relative z-10 scroll-mt-24 bg-pure-white px-4 pb-20 pt-8 sm:px-6 md:pb-24 md:pt-12 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl tracking-tight text-deep-ocean sm:text-4xl">
              Tours más populares
            </h2>
            <p className="mt-3 text-base leading-relaxed text-light-on-surface-variant sm:text-lg">
              Las experiencias favoritas y con más reservas en Isla Holbox.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {popularTours.map((tour, index) => (
              <article
                key={tour.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-light-outline-variant/70 bg-light-surface-container-low shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-vibrant-turquoise hover:shadow-md"
              >
                {/* Contenedor de imagen / placeholder */}
                <div
                  className={`relative aspect-video w-full overflow-hidden rounded-t-lg bg-gradient-to-br ${tour.gradientClass}`}
                >
                  {tour.imageUrl ? (
                    <Image
                      src={tour.imageUrl}
                      alt={tour.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <TourPlaceholderIcon icon={tour.icon} />
                    </div>
                  )}

                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                      index === 0
                        ? "bg-vibrant-turquoise text-pure-white"
                        : "bg-deep-ocean/90 text-pure-white backdrop-blur-xs"
                    }`}
                  >
                    {tour.badge}
                  </span>
                </div>

                {/* Contenido de la tarjeta */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-light-secondary-container px-2.5 py-0.5 text-xs font-medium text-deep-ocean">
                      <Users className="h-3.5 w-3.5" />
                      {tour.bookingsCount} reservas
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-light-on-surface-variant">
                      <Clock className="h-3.5 w-3.5" />
                      {tour.duration}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl text-deep-ocean">
                    {tour.name}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-light-on-surface-variant">
                    {tour.description}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-light-outline-variant/60 pt-4">
                    <div>
                      <span className="block text-xs text-light-on-surface-variant">
                        Desde
                      </span>
                      <p className="font-mono text-lg font-medium text-deep-ocean">
                        {formatPriceMxn(tour.basePriceMxn)}
                      </p>
                      <span className="block text-[11px] text-light-on-surface-variant">
                        por persona
                      </span>
                    </div>

                    <Link
                      href="/reservar"
                      className="inline-flex shrink-0 items-center justify-center rounded-full bg-vibrant-turquoise px-5 py-2.5 text-sm font-semibold text-pure-white shadow-xs transition hover:brightness-95"
                    >
                      Reservar
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/tours"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-deep-ocean bg-transparent px-8 py-3 text-sm font-semibold text-deep-ocean transition hover:bg-deep-ocean hover:text-pure-white sm:text-base"
            >
              Ver todos los tours
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
