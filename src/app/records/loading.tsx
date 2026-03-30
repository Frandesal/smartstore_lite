export default function LoadingRecords() {
  return (
    <div className="p-8 pb-32 animate-pulse mx-auto w-full max-w-[1400px]">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="h-8 w-64 bg-surface-container-highest rounded-lg mb-2" />
          <div className="h-4 w-48 bg-surface-container-highest rounded-md" />
        </div>
      </div>

      <div className="max-w-5xl">
        {/* Date Controls */}
        <div className="flex justify-between items-center mb-8">
          <div className="h-12 w-64 bg-surface-container-highest rounded-2xl" />
          <div className="flex items-center gap-3">
            <div className="h-12 w-32 bg-surface-container-highest rounded-xl" />
            <div className="h-12 w-48 bg-surface-container-highest rounded-xl" />
          </div>
        </div>

        {/* Ledger */}
        <div className="bg-surface-container-highest rounded-[2rem] p-8 h-[500px]" />
      </div>
    </div>
  );
}
