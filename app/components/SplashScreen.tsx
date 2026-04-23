"use client";

import { useEffect, useState } from "react";

const SplashScreen = () => {
  const [phase, setPhase] = useState<"visible" | "liquid" | "done">("visible");

  useEffect(() => {
    const liquidTimer = setTimeout(() => setPhase("liquid"), 1500);
    const doneTimer = setTimeout(() => setPhase("done"), 2400);
    return () => {
      clearTimeout(liquidTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isLiquid = phase === "liquid";

  return (
    <>
      <style>{`
        @keyframes liquid-out {
          0% { clip-path: ellipse(120% 120% at 50% 50%); }
          60% { clip-path: ellipse(55% 80% at 50% 60%); border-radius: 0 0 60% 60% / 0 0 120% 1200%; }
          100% { clip-path: ellipse(0% 0% at 50% 100%); }
        }
      `}</style>

      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
        style={
          isLiquid
            ? {
              animation: "liquid-out 900ms cubic-bezier(0.4, 0, 0.2, 1) forwards",
            }
            : undefined
        }
      >
        <img
          src="/linkaja-logo.png.webp"
          alt="LinkAja"
          className="w-32 h-32 object-contain"
        />
      </div>
    </>
  );
};

export default SplashScreen;
