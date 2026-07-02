type LogoProps = {
  className?: string;
  tone?: "dark" | "light";
};

export default function Logo({ className = "", tone = "dark" }: LogoProps) {
  const primary = tone === "light" ? "text-sand-50" : "text-navy-900";
  const accent = "text-gold-500";

  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`font-serif text-xl tracking-[0.08em] sm:text-2xl ${primary}`}>
        Atlantis
      </span>
      <span className={`text-[10px] font-medium uppercase tracking-[0.45em] ${accent}`}>
        Swim Club
      </span>
    </span>
  );
}
