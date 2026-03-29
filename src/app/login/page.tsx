"use client";

import { useState } from "react";
import { loginAction } from "@/actions/auth";

export default function LoginPage() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await loginAction(pin);
    
    if (result.success) {
      // Hard refresh to force Next.js Middleware evaluation mapping locally
      window.location.href = "/"; 
    } else {
      setError(result.error || "Login failed");
      setLoading(false);
    }
  };

  return (
     <main className="min-h-screen w-full bg-surface text-on-surface flex items-center justify-center relative overflow-hidden">
        
        {/* Immersive Glassmorphism Background Artifact */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] primary-gradient opacity-10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="bg-surface-container-lowest p-12 rounded-[2.5rem] shadow-[0_20px_60px_rgb(0,0,0,0.05)] w-full max-w-[400px] relative z-10 border border-outline-variant/10 text-center animate-in zoom-in-95 duration-500">
             
             {/* Security Center Branding */}
             <div className="w-20 h-20 bg-primary/10 rounded-3xl mx-auto mb-6 flex items-center justify-center border border-primary/20 shadow-inner">
                <span className="material-symbols-outlined text-4xl text-primary font-black">lock</span>
             </div>
             
             <h1 className="font-headline font-black text-3xl tracking-tight mb-2">SmartStore</h1>
             <p className="text-sm font-medium text-outline-variant uppercase tracking-widest mb-8">Admin Terminal Access</p>
             
             <form onSubmit={handleLogin} className="flex flex-col gap-4 relative">
                 <input 
                   type="password"
                   placeholder="PIN"
                   value={pin}
                   onChange={e => {setPin(e.target.value); setError("");}}
                   className="w-full text-center tracking-[0.25em] font-black text-2xl py-5 bg-surface-container-highest border-none rounded-2xl outline-none focus:ring-4 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant/30"
                   maxLength={6}
                   autoFocus
                   required
                 />
                 
                 {error && (
                   <p className="text-error font-bold text-xs uppercase tracking-widest mt-2 animate-in fade-in slide-in-from-top-2">{error}</p>
                 )}
                 
                 <button 
                   type="submit"
                   disabled={pin.length < 4 || loading}
                   className="mt-6 w-full py-5 rounded-[1.25rem] primary-gradient text-white text-sm font-black tracking-[0.1em] uppercase shadow-lg shadow-primary/30 active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale"
                 >
                    {loading ? "Authenticating..." : "Unlock Terminal"}
                 </button>
                 <p className="text-[10px] text-outline-variant/60 font-bold uppercase tracking-widest mt-4">Hint: The PIN is 123456</p>
             </form>
             
        </div>
     </main>
  );
}
