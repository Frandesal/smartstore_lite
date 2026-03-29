"use client";

import { useFormStatus } from "react-dom";
import { updateStoreIdentityAction } from "@/actions/settings";
import { useState } from "react";

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full py-4 rounded-2xl font-headline font-black tracking-wide text-sm uppercase flex items-center justify-center gap-2 transition-all cursor-pointer ${
        pending
          ? "bg-surface-container-high text-on-surface-variant"
          : "bg-primary text-on-primary hover:bg-primary/90 hover:scale-[0.99] shadow-lg shadow-primary/20"
      }`}
    >
      {pending ? (
        <><span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> Saving...</>
      ) : (
        <><span className="material-symbols-outlined text-lg">save</span> Save Changes</>
      )}
    </button>
  );
}

interface StoreIdentityFormProps {
  defaultStoreName: string;
  defaultPosTitle: string;
  defaultCurrency: string;
}

export function StoreIdentityForm({ defaultStoreName, defaultPosTitle, defaultCurrency }: StoreIdentityFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [storeName, setStoreName] = useState(defaultStoreName);
  const [posTitle, setPosTitle] = useState(defaultPosTitle);

  const handleSubmit = async (formData: FormData) => {
    setError(null);
    setSuccess(false);
    const result = await updateStoreIdentityAction(formData);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(result.error ?? "Failed to save.");
    }
  };

  return (
    <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-outline-variant/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <span className="material-symbols-outlined text-primary">storefront</span>
        </div>
        <div>
          <h3 className="font-headline font-black text-lg text-on-surface">Store Identity</h3>
          <p className="text-xs font-medium text-on-surface-variant">Your store's name and branding displayed throughout the app.</p>
        </div>
      </div>

      {/* Live Preview */}
      <div className="mb-6 p-4 rounded-2xl bg-surface-container-high border border-outline-variant/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>concierge</span>
        </div>
        <div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Preview</p>
          <p className="font-headline font-black text-on-surface">{storeName || "SmartStore Lite"}</p>
          <p className="text-xs text-primary font-bold">{posTitle || "Concierge POS"}</p>
        </div>
      </div>

      <form action={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="storeName" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Store Name</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-lg">storefront</span>
            <input
              id="storeName" name="storeName" required minLength={2} maxLength={64}
              value={storeName} onChange={e => setStoreName(e.target.value)}
              placeholder="e.g. SmartStore Lite"
              className="w-full bg-surface-container-highest rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all border border-transparent focus:border-primary/30"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="posTitle" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">POS Terminal Title</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-lg">point_of_sale</span>
            <input
              id="posTitle" name="posTitle" required minLength={2} maxLength={64}
              value={posTitle} onChange={e => setPosTitle(e.target.value)}
              placeholder="e.g. Concierge POS"
              className="w-full bg-surface-container-highest rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all border border-transparent focus:border-primary/30"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="currency" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Currency Symbol</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-lg">currency_exchange</span>
            <input
              id="currency" name="currency" required maxLength={4}
              defaultValue={defaultCurrency}
              placeholder="₱"
              className="w-full bg-surface-container-highest rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all border border-transparent focus:border-primary/30"
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-error/10 text-error text-sm font-semibold border border-error/20">
            <span className="material-symbols-outlined text-base">error</span> {error}
          </div>
        )}
        {success && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
            <span className="material-symbols-outlined text-base">check_circle</span> Changes saved successfully!
          </div>
        )}

        <SaveButton />
      </form>
    </div>
  );
}
