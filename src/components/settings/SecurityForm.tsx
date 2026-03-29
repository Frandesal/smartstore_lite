"use client";

import { useState, useRef } from "react";
import { updateAdminPinAction } from "@/actions/settings";

function PinInput({ id, name, label, value, onChange, placeholder }: {
  id: string; name: string; label: string;
  value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 8);
    onChange(val);
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">{label}</label>
      <div className="relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-lg">pin</span>
        <input
          id={id} name={name}
          type={visible ? "text" : "password"}
          inputMode="numeric"
          value={value}
          onChange={handleChange}
          placeholder={placeholder ?? "••••••"}
          required minLength={4} maxLength={8}
          className="w-full bg-surface-container-highest rounded-2xl py-4 pl-12 pr-12 text-sm font-black tracking-[0.3em] focus:ring-2 focus:ring-primary/20 outline-none transition-all border border-transparent focus:border-primary/30"
        />
        <button
          type="button"
          onClick={() => setVisible(v => !v)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant hover:text-on-surface transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">{visible ? "visibility_off" : "visibility"}</span>
        </button>
      </div>
      {/* PIN strength dots */}
      <div className="flex gap-1.5 ml-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
              i < value.length
                ? value.length >= 6 ? "bg-primary" : "bg-[rgb(246,190,79)]"
                : "bg-surface-container-highest"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function SecurityForm() {
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const pinMatch = newPin.length > 0 && confirmPin.length > 0 && newPin === confirmPin;
  const pinMismatch = newPin.length > 0 && confirmPin.length > 0 && newPin !== confirmPin;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pending) return;

    setError(null);
    setSuccess(false);

    // Client-side validation
    if (!currentPin || !newPin || !confirmPin) {
      setError("All fields are required."); return;
    }
    if (newPin.length < 4) {
      setError("New PIN must be at least 4 digits."); return;
    }
    if (newPin !== confirmPin) {
      setError("New PIN and confirmation do not match."); return;
    }

    setPending(true);
    const formData = new FormData();
    formData.set("currentPin", currentPin);
    formData.set("newPin", newPin);
    formData.set("confirmPin", confirmPin);

    const result = await updateAdminPinAction(formData);
    setPending(false);

    if (result.success) {
      setSuccess(true);
      setCurrentPin(""); setNewPin(""); setConfirmPin("");
      setTimeout(() => setSuccess(false), 4000);
    } else {
      setError(result.error ?? "Failed to update PIN.");
    }
  };

  return (
    <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-outline-variant/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center">
          <span className="material-symbols-outlined text-error">lock</span>
        </div>
        <div>
          <h3 className="font-headline font-black text-lg text-on-surface">Security — Admin PIN</h3>
          <p className="text-xs font-medium text-on-surface-variant">Update the manager access PIN. Must be 4–8 digits.</p>
        </div>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
        <PinInput id="currentPin" name="currentPin" label="Current PIN" value={currentPin} onChange={setCurrentPin} />
        <PinInput id="newPin" name="newPin" label="New PIN" value={newPin} onChange={setNewPin} placeholder="4–8 digits" />
        <PinInput id="confirmPin" name="confirmPin" label="Confirm New PIN" value={confirmPin} onChange={setConfirmPin} />

        {pinMismatch && (
          <p className="text-xs font-bold text-error flex items-center gap-1 ml-1">
            <span className="material-symbols-outlined text-sm">cancel</span> PINs do not match
          </p>
        )}
        {pinMatch && (
          <p className="text-xs font-bold text-primary flex items-center gap-1 ml-1">
            <span className="material-symbols-outlined text-sm">check_circle</span> PINs match
          </p>
        )}

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-error/10 text-error text-sm font-semibold border border-error/20">
            <span className="material-symbols-outlined text-base">error</span> {error}
          </div>
        )}
        {success && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
            <span className="material-symbols-outlined text-base">verified_user</span> PIN updated successfully!
          </div>
        )}

        <button
          type="submit"
          disabled={pending || pinMismatch}
          className={`w-full py-4 rounded-2xl font-headline font-black tracking-wide text-sm uppercase flex items-center justify-center gap-2 transition-all cursor-pointer ${
            pending || pinMismatch
              ? "bg-surface-container-high text-on-surface-variant cursor-not-allowed"
              : "bg-error text-white hover:bg-error/90 hover:scale-[0.99] shadow-lg shadow-error/20"
          }`}
        >
          {pending
            ? <><span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> Updating...</>
            : <><span className="material-symbols-outlined text-lg">lock_reset</span> Update PIN</>
          }
        </button>
      </form>
    </div>
  );
}
