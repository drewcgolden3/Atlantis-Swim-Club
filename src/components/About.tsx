import Image from "next/image";
import Reveal from "./Reveal";

const PILLARS = [
  {
    title: "Bespoke coaching",
    body: "Every swimmer is coached to their own stroke, pace, and goals — not a one-size program.",
  },
  {
    title: "Every level welcome",
    body: "From a first time in the water to competitive racing, there is a lane built for you here.",
  },
  {
    title: "A calmer kind of club",
    body: "Wellness-minded facilities and unhurried instruction, so progress feels like ease, not pressure.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-sand-50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-950/20">
            <Image
              src="https://images.unsplash.com/photo-1613152184920-bc1c4ab7fd1d?w=1400&q=80&auto=format&fit=crop"
              alt="Serene courtyard pool with calm, lit water"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden max-w-[220px] rounded-2xl border border-gold-400/30 bg-navy-900 p-5 text-sand-50 shadow-xl sm:block">
            <p className="font-serif text-lg italic text-gold-400">
              &ldquo;Unhurried, expert, and genuinely welcoming.&rdquo;
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
              About Atlantis
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-navy-900 sm:text-5xl">
              Aquatic education, done with real craft.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-navy-800/80">
              Atlantis Swim Club brings elite-level coaching to swimmers across
              Cape Cod — whether your child is building water safety and
              confidence, you are refining your own technique, or you are
              training for competitive racing. Our new home in East Sandwich
              lets us build the calm, dedicated space our swimmers deserve.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-1">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={0.2 + i * 0.08}>
                <div className="flex gap-4 border-l-2 border-gold-400/50 pl-5">
                  <div>
                    <h3 className="font-serif text-xl text-navy-900">{pillar.title}</h3>
                    <p className="mt-1.5 text-navy-800/75">{pillar.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
