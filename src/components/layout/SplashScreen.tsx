"use client";

import { useEffect, useState } from "react";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 18 + 8;
      });
    }, 120);

    // Start fade-out after 1.6s
    const fadeTimer = setTimeout(() => setFading(true), 1600);
    // Remove from DOM after fade completes
    const removeTimer = setTimeout(() => setVisible(false), 2100);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-500 ${fading ? "opacity-0" : "opacity-100"}`}
      style={{ background: "linear-gradient(135deg, #08001a 0%, #0a0028 40%, #0d0040 100%)" }}
    >
      {/* Bokeh dots */}
      {[
        { size: 200, x: "10%", y: "15%", opacity: 0.06 },
        { size: 120, x: "80%", y: "20%", opacity: 0.08 },
        { size: 80,  x: "70%", y: "75%", opacity: 0.05 },
        { size: 160, x: "15%", y: "70%", opacity: 0.07 },
        { size: 60,  x: "50%", y: "10%", opacity: 0.04 },
      ].map((dot, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: dot.size,
            height: dot.size,
            left: dot.x,
            top: dot.y,
            opacity: dot.opacity,
            background: "radial-gradient(circle, #7c4dff, transparent)",
            transform: "translate(-50%, -50%)",
            filter: "blur(20px)",
          }}
        />
      ))}

      {/* Logo icon */}
      <div
        className="relative mb-8 animate-in zoom-in-75 duration-700"
        style={{ animationTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
      >
        <div
          className="w-28 h-28 rounded-[2rem] flex items-center justify-center shadow-2xl"
          style={{ background: "linear-gradient(135deg, #7c4dff 0%, #4e8bff 100%)" }}
        >
          <span
            className="material-symbols-outlined text-white"
            style={{ fontSize: 56, fontVariationSettings: "'FILL' 1" }}
          >
            storefront
          </span>
        </div>
        {/* Glow */}
        <div
          className="absolute inset-0 rounded-[2rem] blur-2xl opacity-60 -z-10"
          style={{ background: "linear-gradient(135deg, #7c4dff, #4e8bff)" }}
        />
      </div>

      {/* App name */}
      <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <h1
          className="font-headline font-black text-4xl text-white tracking-tight mb-1"
          style={{ textShadow: "0 0 30px rgba(124,77,255,0.5)" }}
        >
          SmartStore
        </h1>
        <p
          className="text-lg font-bold tracking-[0.3em] uppercase"
          style={{ color: "#a78bff" }}
        >
          Lite
        </p>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-48">
        <div className="h-0.5 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
          <div
            className="h-full rounded-full transition-all duration-75"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: "linear-gradient(90deg, #7c4dff, #4e8bff)",
            }}
          />
        </div>
        <p className="text-center text-[10px] font-bold mt-2" style={{ color: "rgba(255,255,255,0.3)" }}>
          INITIALIZING SYSTEM
        </p>
      </div>
    </div>
  );
}
