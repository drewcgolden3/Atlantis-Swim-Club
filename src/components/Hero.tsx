import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center overflow-hidden bg-navy-950"
    >
      <Image
        src="https://images.unsplash.com/photo-1571666402424-c17d7e0cf0dd?w=2400&q=80&auto=format&fit=crop"
        alt="Sunlit infinity pool overlooking the coast"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-navy-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-navy-950/10 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-navy-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400 backdrop-blur-sm">
            Relocating to East Sandwich, MA · Opening July 7, 2027
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="mt-7 max-w-3xl text-balance font-serif text-5xl font-medium leading-[1.05] text-sand-50 sm:text-6xl md:text-7xl">
            Where champions learn to <em className="italic text-gold-400">move through water.</em>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-sand-100/85 sm:text-xl">
            Atlantis Swim Club has guided Cape Cod swimmers of every level for
            years — from a first splash to championship starting blocks. We
            are bringing that same craft to a beautiful new home at the
            Riverview School in East Sandwich.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="#contact"
              className="cursor-pointer rounded-full bg-gold-500 px-7 py-3.5 text-center text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              Reserve Your Spot
            </Link>
            <Link
              href="#programs"
              className="cursor-pointer rounded-full border border-sand-50/30 px-7 py-3.5 text-center text-sm font-semibold text-sand-50 transition-colors hover:border-sand-50/60 hover:bg-sand-50/5"
            >
              Explore Programs
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-8 z-10 hidden justify-center sm:flex">
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-sand-50/40 p-1.5">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-gold-400" />
        </span>
      </div>
    </section>
  );
}
