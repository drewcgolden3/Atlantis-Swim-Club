import Image from "next/image";
import Countdown from "./Countdown";
import Reveal from "./Reveal";

const ADDRESS = "551 MA-6A, East Sandwich, MA 02537";
const LAT = 41.7422;
const LON = -70.4526;
const BBOX = `${LON - 0.01},${LAT - 0.006},${LON + 0.01},${LAT + 0.006}`;
const MAPS_EMBED_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
  BBOX
)}&layer=mapnik&marker=${LAT}%2C${LON}`;
const MAPS_DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  ADDRESS
)}`;

export default function NewLocation() {
  return (
    <section id="new-home" className="relative overflow-hidden bg-navy-900 py-24 sm:py-32">
      <Image
        src="https://images.unsplash.com/photo-1629259398284-864e5810536c?w=2000&q=75&auto=format&fit=crop"
        alt="Cape Cod coastal shoreline"
        fill
        sizes="100vw"
        className="object-cover opacity-15"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
                A New Home
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-sand-50 sm:text-5xl">
                We&rsquo;re moving to the Riverview School.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-sand-100/80">
                Atlantis Swim Club is relocating to a dedicated home in the
                lower level of the Riverview School in East Sandwich. Same
                coaching, same community — a brand new space built around it.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <dl className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <svg
                    className="mt-1 h-5 w-5 shrink-0 text-gold-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M12 21s7-6.3 7-12a7 7 0 10-14 0c0 5.7 7 12 7 12z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  <div>
                    <dt className="sr-only">Address</dt>
                    <dd className="text-sand-50">{ADDRESS}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="mt-1 h-5 w-5 shrink-0 text-gold-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <rect x="3.5" y="5" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <div>
                    <dt className="sr-only">Opening date</dt>
                    <dd className="text-sand-50">Opening July 7, 2027</dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-10">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sand-100/60">
                  Counting down to opening day
                </p>
                <Countdown />
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <a
                href={MAPS_DIRECTIONS_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-sand-50/30 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:border-gold-400/60 hover:text-gold-400"
              >
                Get Directions
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-[1.75rem] border border-sand-50/10 shadow-2xl shadow-navy-950/40">
              <iframe
                title="Map to Atlantis Swim Club's new location in East Sandwich, MA"
                src={MAPS_EMBED_SRC}
                className="h-[380px] w-full grayscale-[15%] sm:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
