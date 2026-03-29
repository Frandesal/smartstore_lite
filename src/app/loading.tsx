export default function Loading() {
  return (
    <div className="flex items-center justify-center h-full w-full min-h-[60vh]">
      <div className="flex flex-col items-center gap-6">
        {/* Spinning ring */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-surface-container-highest" />
          <div
            className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"
            style={{ animationDuration: "0.7s" }}
          />
          <div className="absolute inset-3 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
          </div>
        </div>
        <div className="text-center">
          <p className="font-headline font-black text-on-surface text-sm">Loading...</p>
          <p className="text-xs font-medium text-on-surface-variant mt-0.5">Please wait</p>
        </div>
      </div>
    </div>
  );
}
