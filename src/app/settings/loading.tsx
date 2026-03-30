export default function LoadingSettings() {
  return (
    <div className="p-8 pb-32 animate-pulse mx-auto w-full max-w-[1400px]">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="h-8 w-64 bg-surface-container-highest rounded-lg mb-2" />
          <div className="h-4 w-48 bg-surface-container-highest rounded-md" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl">
        <div className="bg-surface-container-highest rounded-3xl h-[400px]" />
        <div className="bg-surface-container-highest rounded-3xl h-[400px]" />
        <div className="bg-surface-container-highest rounded-3xl h-[600px] md:col-span-2" />
      </div>
    </div>
  );
}
