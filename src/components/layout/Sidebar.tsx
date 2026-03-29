"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/",          icon: "point_of_sale", label: "POS"      },
  { href: "/dashboard", icon: "dashboard",     label: "Dash"     },
  { href: "/records",   icon: "receipt_long",  label: "Records"  },
  { href: "/inventory", icon: "inventory_2",   label: "Stock"    },
  { href: "/expenses",  icon: "payments",      label: "Expenses" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-full w-24 flex flex-col items-center py-6 bg-surface-container-low border-none font-headline text-sm font-medium tracking-wide">
      {/* Logo */}
      <div className="mb-8 flex flex-col items-center gap-1">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
          style={{ background: "linear-gradient(135deg, #7c4dff 0%, #4e8bff 100%)" }}
        >
          <span
            className="material-symbols-outlined text-white"
            style={{ fontSize: 26, fontVariationSettings: "'FILL' 1" }}
          >
            storefront
          </span>
        </div>
        <span className="text-[9px] font-black uppercase tracking-widest text-outline-variant text-center leading-tight">
          SmartStore
        </span>
      </div>

      <nav className="flex flex-col gap-3 w-full px-2 flex-1">
        {NAV_ITEMS.map(({ href, icon, label }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-primary/15 text-primary shadow-sm scale-95 border border-primary/20"
                  : "text-on-surface-variant hover:bg-surface/80 hover:text-on-surface"
              }`}
            >
              <span
                className={`material-symbols-outlined mb-1 transition-all ${isActive ? "scale-110" : ""}`}
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {icon}
              </span>
              <span className="text-[10px] uppercase tracking-tighter font-bold">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section: Settings + Logout */}
      <div className="flex flex-col items-center gap-2 w-full px-2">
        <Link
          href="/settings"
          className={`w-full flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 ${
            pathname.startsWith("/settings")
              ? "bg-primary/15 text-primary border border-primary/20"
              : "text-on-surface-variant hover:bg-surface/80 hover:text-on-surface"
          }`}
        >
          <span
            className="material-symbols-outlined mb-1"
            style={pathname.startsWith("/settings") ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            settings
          </span>
          <span className="text-[10px] uppercase tracking-tighter font-bold">Settings</span>
        </Link>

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
