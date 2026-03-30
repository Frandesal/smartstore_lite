export default function LoadingInventory() {
  return (
    <div className="p-8 pb-32 animate-pulse mx-auto w-full max-w-[1400px]">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="h-8 w-64 bg-surface-container-highest rounded-lg mb-2" />
          <div className="h-4 w-48 bg-surface-container-highest rounded-md" />
        </div>
      </div>

      <div className="flex gap-8">
        {/* Left Col (Ledger) */}
        <div className="flex-1 max-w-4xl mx-auto w-full">
          <div className="mb-8 grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
               <div key={i} className="p-6 rounded-[2rem] bg-surface-container-highest h-32" />
            ))}
          </div>
          
          <div className="flex justify-between items-end mb-6">
            <div className="h-6 w-48 bg-surface-container-highest rounded-lg" />
            <div className="h-4 w-32 bg-surface-container-highest rounded-md" />
          </div>

          <div className="grid grid-cols-1 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-2xl bg-surface-container-highest h-20" />
            ))}
          </div>
        </div>

        {/* Right Col (Form Area) */}
        <div className="w-[380px] flex-shrink-0">
          <div className="bg-surface-container-highest rounded-3xl h-[600px]" />
        </div>
      </div>
    </div>
  );
}
