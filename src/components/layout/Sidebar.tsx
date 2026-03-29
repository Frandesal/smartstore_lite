"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-full w-24 flex flex-col items-center py-6 bg-surface-container-low border-none font-headline text-sm font-medium tracking-wide">
      {/* Logo */}
      <div className="mb-10">
        <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          concierge
        </span>
      </div>

      <nav className="flex flex-col gap-6 w-full px-2">
        <Link 
          href="/" 
          className={`flex flex-col items-center justify-center p-3 transition-all ${
            pathname === "/" 
              ? "bg-surface-container-lowest text-primary rounded-xl shadow-sm scale-95" 
              : "text-on-surface-variant hover:bg-surface/50 rounded-xl"
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={pathname === "/" ? { fontVariationSettings: "'FILL' 1" } : {}}>
            point_of_sale
          </span>
          <span className="text-[10px] uppercase tracking-tighter">POS</span>
        </Link>

        <Link 
          href="/dashboard"
          className={`flex flex-col items-center justify-center p-3 transition-all ${
            pathname.startsWith("/dashboard") 
              ? "bg-surface-container-lowest text-primary rounded-xl shadow-sm scale-95" 
              : "text-on-surface-variant hover:bg-surface/50 rounded-xl"
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={pathname.startsWith("/dashboard") ? { fontVariationSettings: "'FILL' 1" } : {}}>
            dashboard
          </span>
          <span className="text-[10px] uppercase tracking-tighter">Dash</span>
        </Link>
        
        <Link 
          href="/records"
          className={`flex flex-col items-center justify-center p-3 transition-all ${
            pathname.startsWith("/records") 
              ? "bg-surface-container-lowest text-primary rounded-xl shadow-sm scale-95" 
              : "text-on-surface-variant hover:bg-surface/50 rounded-xl"
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={pathname.startsWith("/records") ? { fontVariationSettings: "'FILL' 1" } : {}}>
            receipt_long
          </span>
          <span className="text-[10px] uppercase tracking-tighter">Records</span>
        </Link>

        <Link 
          href="/inventory"
          className={`flex flex-col items-center justify-center p-3 transition-all ${
            pathname.startsWith("/inventory") 
              ? "bg-surface-container-lowest text-primary rounded-xl shadow-sm scale-95" 
              : "text-on-surface-variant hover:bg-surface/50 rounded-xl"
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={pathname.startsWith("/inventory") ? { fontVariationSettings: "'FILL' 1" } : {}}>
            inventory_2
          </span>
          <span className="text-[10px] uppercase tracking-tighter">Stock</span>
        </Link>

        <Link 
          href="/expenses"
          className={`flex flex-col items-center justify-center p-3 transition-all ${
            pathname.startsWith("/expenses") 
              ? "bg-surface-container-lowest text-primary rounded-xl shadow-sm scale-95" 
              : "text-on-surface-variant hover:bg-surface/50 rounded-xl"
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={pathname.startsWith("/expenses") ? { fontVariationSettings: "'FILL' 1" } : {}}>
            payments
          </span>
          <span className="text-[10px] uppercase tracking-tighter">Expenses</span>
        </Link>
      </nav>

      {/* Logout Navigation */}
      <div className="mt-auto flex flex-col items-center gap-4 w-full px-2">
        <button 
          onClick={async () => {
             const { logoutAction } = await import("@/actions/auth");
             await logoutAction();
             window.location.href = "/login";
          }}
          className="flex flex-col items-center justify-center p-3 text-on-surface-variant hover:bg-surface-variant hover:text-error rounded-xl transition-all cursor-pointer w-full group"
        >
           <span className="material-symbols-outlined mb-1 group-hover:scale-110 transition-transform">logout</span>
           <span className="text-[10px] uppercase tracking-tighter font-bold">Exit</span>
        </button>
      </div>
    </aside>
  );
}
