import Image from "next/image";
import { RevealGroup, RevealItem } from "./Reveal";
import Reveal from "./Reveal";

const PROGRAMS = [
  {
    name: "Youth Aquatics",
    tagline: "Water safety & stroke development",
    body: "A joyful, patient introduction to the water for young swimmers — building safety, comfort, and the fundamentals of every stroke.",
    image:
      "https://images.unsplash.com/photo-1639477651629-3afd5d79654d?w=1200&q=80&auto=format&fit=crop",
    alt: "Two young swimmers practicing with pool noodles at the pool edge",
  },
  {
    name: "Adult Mastery",
    tagline: "Technique refinement, every level",
    body: "Sophisticated, one-on-one-minded coaching that takes you from foundational comfort in the water to genuinely fluid, efficient technique.",
    image:
      "https://images.unsplash.com/photo-1544843776-7c98a52e08a4?w=1200&q=80&auto=format&fit=crop",
    alt: "Adult relaxing in calm heated pool water",
  },
  {
    name: "Technical Racing",
    tagline: "Speed, endurance, and starts",
    body: "Expert-led training for competitive athletes — race-pace sets, technical stroke work, and the endurance to hold it under pressure.",
    image:
      "https://images.unsplash.com/photo-1560089000-7433a4ebbd64?w=1200&q=80&auto=format&fit=crop",
    alt: "Competitive swimmer racing in butterfly stroke",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
              Programs
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-sand-50 sm:text-5xl">
              A lane for every stage of the journey.
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <RevealItem key={program.name}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-sand-50/10 bg-navy-900/60 transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                    {program.tagline}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-sand-50">{program.name}</h3>
                  <p className="mt-3 text-sand-100/70">{program.body}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
