"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Target launch: Spring Equinox — March 20, 2027
const TARGET_DATE = new Date("2027-03-20T10:00:00Z").getTime();

function calculateTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = Math.max(0, TARGET_DATE - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const initial = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 0);
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hours", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Mins", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Secs", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div className="grid w-full max-w-sm sm:max-w-md grid-cols-4 gap-2 sm:gap-3">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center rounded-xl border border-[#C8A96A]/35 bg-[#1B3B2B]/70 px-1.5 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md shadow-inner"
        >
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAF9F6] tabular-nums">
            {unit.value}
          </span>
          <span className="mt-0.5 text-[9px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#D9BE84]">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
