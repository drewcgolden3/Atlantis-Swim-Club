"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const OPENING_DATE = new Date("2027-07-07T09:00:00-04:00");

function getTimeParts(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: diff <= 0,
  };
}

function DigitColumn({ value, label }: { value: number; label: string }) {
  const shouldReduceMotion = useReducedMotion();
  const display = value.toString().padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-gold-400/30 bg-navy-900/40 sm:h-20 sm:w-20">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={display}
            initial={shouldReduceMotion ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { y: -16, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-2xl font-medium text-gold-400 sm:text-4xl"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[10px] uppercase tracking-[0.2em] text-sand-100/70 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const [parts, setParts] = useState<ReturnType<typeof getTimeParts> | null>(null);

  useEffect(() => {
    setParts(getTimeParts(OPENING_DATE));
    const id = setInterval(() => setParts(getTimeParts(OPENING_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  if (!parts) {
    return (
      <div className="flex items-start gap-2.5 sm:gap-4" aria-hidden>
        <DigitColumn value={0} label="Days" />
        <DigitColumn value={0} label="Hours" />
        <DigitColumn value={0} label="Min" />
        <DigitColumn value={0} label="Sec" />
      </div>
    );
  }

  if (parts.done) {
    return (
      <p className="font-serif text-2xl italic text-gold-400">
        Atlantis is now open at our new home.
      </p>
    );
  }

  return (
    <div className="flex items-start gap-2.5 sm:gap-4">
      <DigitColumn value={parts.days} label="Days" />
      <DigitColumn value={parts.hours} label="Hours" />
      <DigitColumn value={parts.minutes} label="Min" />
      <DigitColumn value={parts.seconds} label="Sec" />
    </div>
  );
}
