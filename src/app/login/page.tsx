"use client";

import { useState } from "react";
import { loginAction } from "@/actions/auth";

export default function LoginPage() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await loginAction(pin);
    
    if (result.success) {
      window.location.href = "/";
    } else {
      setError(result.error || "Invalid PIN");
      setLoading(false);
      setPin("");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const handlePinPad = (digit: string) => {
    if (pin.length < 6) setPin(p => p + digit);
    setError("");
  };

  const handleDelete = () => setPin(p => p.slice(0, -1));

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#0a0a14] relative overflow-hidden select-none">

      {/* Background ambient glows */}
      <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] rounded-full bg-[#5c35d6]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[5%] w-[500px] h-[500px] rounded-full bg-[#4e8bff]/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#7c4dff]/5 blur-[150px] pointer-events-none" />

      {/* Subtle grid texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />

      {/* Card */}
      <div
        className={`relative z-10 w-full max-w-[380px] mx-4 transition-all duration-300 ${shake ? "translate-x-2 rotate-1" : "translate-x-0 rotate-0"}`}
        style={{ animation: shake ? "shake 0.4s ease-in-out" : "none" }}
      >
        <div
          className="rounded-[2rem] p-8 flex flex-col items-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)"
          }}
        >
          {/* Icon Badge */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
            style={{
              background: "linear-gradient(135deg, #7c4dff, #5c35d6)",
              boxShadow: "0 8px 32px rgba(124,77,255,0.4)"
            }}
          >
            <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
          </div>

          {/* Title */}
          <h1 className="text-white text-2xl font-black tracking-tight mb-1" style={{ fontFamily: "'Manrope', sans-serif" }}>
            SmartStore Lite
          </h1>
          <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mb-8">Admin Terminal</p>

          {/* PIN Dots Display */}
          <div className="flex gap-3 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full transition-all duration-300"
                style={{
                  background: i < pin.length
                    ? "linear-gradient(135deg, #7c4dff, #4e8bff)"
                    : "rgba(255,255,255,0.12)",
                  boxShadow: i < pin.length ? "0 0 12px rgba(124,77,255,0.6)" : "none",
                  transform: i < pin.length ? "scale(1.2)" : "scale(1)"
                }}
              />
            ))}
          </div>

          {/* Error */}
          {error && (
            <p className="text-[#ff5c5c] text-xs font-bold uppercase tracking-widest mb-4 animate-in fade-in slide-in-from-top-2">
              {error}
            </p>
          )}

          {/* PIN Pad */}
          <form onSubmit={handleLogin} className="w-full">
            <div className="grid grid-cols-3 gap-3 mb-3">
              {["1","2","3","4","5","6","7","8","9"].map(d => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handlePinPad(d)}
                  className="h-14 rounded-xl text-white text-xl font-bold transition-all duration-150 active:scale-95"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.10)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={handleDelete}
                className="h-14 rounded-xl text-white/50 text-sm font-bold transition-all duration-150 active:scale-95 flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <span className="material-symbols-outlined text-xl">backspace</span>
              </button>
              <button
                type="button"
                onClick={() => handlePinPad("0")}
                className="h-14 rounded-xl text-white text-xl font-bold transition-all duration-150 active:scale-95"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.10)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
              >
                0
              </button>
              <button
                type="submit"
                disabled={pin.length < 4 || loading}
                className="h-14 rounded-xl text-white text-sm font-black uppercase tracking-widest transition-all duration-150 active:scale-95 disabled:opacity-30 flex items-center justify-center"
                style={{
                  background: pin.length >= 4 ? "linear-gradient(135deg, #7c4dff, #5c35d6)" : "rgba(255,255,255,0.04)",
                  boxShadow: pin.length >= 4 ? "0 8px 24px rgba(124,77,255,0.4)" : "none",
                  border: "1px solid rgba(255,255,255,0.08)"
                }}
              >
                {loading
                  ? <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                  : <span className="material-symbols-outlined text-xl">arrow_forward</span>
                }
              </button>
            </div>
          </form>

          {/* Hint */}
          <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mt-6">
            Default PIN: 123456
          </p>
        </div>

        {/* Bottom label */}
        <p className="text-center text-white/20 text-[10px] font-bold uppercase tracking-[0.2em] mt-6">
          Secured &bull; SmartStore Lite &bull; v1.0
        </p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px) rotate(-1deg); }
          40% { transform: translateX(8px) rotate(1deg); }
          60% { transform: translateX(-6px) rotate(-0.5deg); }
          80% { transform: translateX(6px) rotate(0.5deg); }
        }
      `}</style>
    </main>
  );
}
