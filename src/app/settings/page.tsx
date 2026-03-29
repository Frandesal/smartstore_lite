import { Sidebar } from "@/components/layout/Sidebar";
import { getSettings, getCategories } from "@/actions/settings";
import { StoreIdentityForm } from "@/components/settings/StoreIdentityForm";
import { SecurityForm } from "@/components/settings/SecurityForm";
import { CategoryManager } from "@/components/settings/CategoryManager";

export default async function SettingsPage() {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);

  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold border-b border-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
          </div>
          <div>
            <h1 className="text-xl font-black text-on-surface tracking-tight">System Settings</h1>
            <p className="text-xs font-medium text-on-surface-variant -mt-0.5">Manage store identity, security, and catalog configuration</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] overflow-y-auto w-full bg-surface">
        <div className="max-w-5xl mx-auto p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

          {/* Section Label */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-outline-variant/20" />
            <span className="text-xs font-black uppercase tracking-widest text-outline-variant">Store Configuration</span>
            <div className="flex-1 h-px bg-outline-variant/20" />
          </div>

          {/* Two-column grid: Identity + Security */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StoreIdentityForm
              defaultStoreName={settings.storeName}
              defaultPosTitle={settings.posTitle}
              defaultCurrency={settings.currency}
            />
            <SecurityForm />
          </div>

          {/* Section Label */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-outline-variant/20" />
            <span className="text-xs font-black uppercase tracking-widest text-outline-variant">Catalog Configuration</span>
            <div className="flex-1 h-px bg-outline-variant/20" />
          </div>

          {/* Category Manager — full width */}
          <CategoryManager categories={categories} />

          {/* Section Label */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-outline-variant/20" />
            <span className="text-xs font-black uppercase tracking-widest text-outline-variant">System Information</span>
            <div className="flex-1 h-px bg-outline-variant/20" />
          </div>

          {/* System Info card */}
          <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-outline-variant/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { label: "Application", value: "SmartStore Lite" },
                { label: "Database", value: "SQLite (Local)" },
                { label: "Version", value: "Phase 10" },
                { label: "Framework", value: "Next.js 16" },
              ].map(item => (
                <div key={item.label}>
                  <p className="text-[10px] font-black uppercase tracking-widest text-outline-variant mb-1">{item.label}</p>
                  <p className="font-headline font-bold text-on-surface text-sm">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
