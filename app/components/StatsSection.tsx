"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { target: 80, decimals: 0, suffix: " Juta+", label: "Pengguna Terdaftar" },
  { target: 500, decimals: 0, suffix: " Ribu+", label: "Merchant Partner" },
  { target: 21, decimals: 0, suffix: "+", label: "Bank & Mitra" },
  { target: 4.8, decimals: 1, suffix: "/5.0 ⭐", label: "Rating Pengguna" },
];

const DURATION = 1500;

function useCountUp(target: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      setCount(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [active, target]);

  return count;
}

const StatCard = ({
  target,
  decimals,
  suffix,
  label,
  active,
}: {
  target: number;
  decimals: number;
  suffix: string;
  label: string;
  active: boolean;
}) => {
  const count = useCountUp(target, active);
  return (
    <div className="flex flex-col items-center">
      <span className="text-3xl font-extrabold tracking-tight tabular-nums">
        {count.toFixed(decimals)}
        {suffix}
      </span>
      <span className="mt-1 text-sm text-red-100 font-medium uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
};

const StatsSection = () => {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-brand">
      <div className="max-w-screen-xl mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} active={active} />
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
