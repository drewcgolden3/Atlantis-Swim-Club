import Reveal from "./Reveal";

const CURRENT_HOURS = [
  { days: "Monday – Friday", time: "7:00–11:00am, 2:00–7:00pm" },
  { days: "Saturday – Sunday", time: "9:00am–1:00pm" },
];

export default function HoursContact() {
  return (
    <section id="contact" className="bg-sand-100 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
                Visit &amp; Connect
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-navy-900 sm:text-5xl">
                Hours &amp; contact
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-lg leading-relaxed text-navy-800/80">
                Have a question about programs, membership, or the move to
                East Sandwich? Reach out — we&rsquo;d love to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="tel:+15088622535"
                  className="group flex cursor-pointer items-center gap-3 rounded-xl border border-navy-900/10 bg-sand-50 px-5 py-4 transition-colors hover:border-gold-400/50"
                >
                  <svg className="h-5 w-5 text-gold-600" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M4 5c0-.6.4-1 1-1h3l2 5-2 1.5a11 11 0 005 5L14.5 14l5 2v3c0 .6-.4 1-1 1C10.5 20 4 13.5 4 5z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-navy-900 group-hover:text-navy-950">
                    (508) 862-2535
                  </span>
                </a>
                <a
                  href="mailto:hello@atlantissportsyarmouth.com"
                  className="group flex cursor-pointer items-center gap-3 rounded-xl border border-navy-900/10 bg-sand-50 px-5 py-4 transition-colors hover:border-gold-400/50"
                >
                  <svg className="h-5 w-5 text-gold-600" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M4.5 7l7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="break-all text-navy-900 group-hover:text-navy-950">
                    hello@atlantissportsyarmouth.com
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-navy-900/10 bg-sand-50 p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Open Now
                </p>
                <h3 className="mt-2 font-serif text-2xl text-navy-900">Current Location</h3>
                <p className="mt-1 text-sm text-navy-800/60">
                  @ Freestyle Living, 822 Route 28, South Yarmouth, MA
                </p>
                <ul className="mt-6 space-y-3">
                  {CURRENT_HOURS.map((row) => (
                    <li
                      key={row.days}
                      className="flex justify-between gap-4 border-t border-navy-900/10 pt-3 text-sm first:border-t-0 first:pt-0"
                    >
                      <span className="text-navy-900">{row.days}</span>
                      <span className="text-navy-800/70">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="h-full rounded-2xl border border-gold-400/40 bg-navy-900 p-7 text-sand-50">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Opening July 7, 2027
                </p>
                <h3 className="mt-2 font-serif text-2xl">New Location</h3>
                <p className="mt-1 text-sm text-sand-100/70">
                  Riverview School (lower level), 551 MA-6A, East Sandwich, MA
                </p>
                <p className="mt-6 text-sm leading-relaxed text-sand-100/70">
                  Hours for our East Sandwich home will be announced closer to
                  opening day. Call or email us to be the first to know.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
