export default function LoadingPOS() {
  return (
    <div className="flex-1 flex overflow-hidden animate-pulse">
      {/* Main POS Area Skeleton */}
      <main className="flex-1 flex flex-col p-6 overflow-hidden pr-8 border-r border-outline-variant/10">
        <div className="flex justify-between items-end mb-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-2xl bg-surface-container-highest" />
              <div className="h-8 w-48 bg-surface-container-highest rounded-lg" />
            </div>
            <div className="h-4 w-64 bg-surface-container-highest rounded-lg mt-2" />
          </div>
          <div className="h-12 w-96 bg-surface-container-highest rounded-2xl" />
        </div>

        {/* Filters Skeleton */}
        <div className="flex items-center gap-2 mb-6 overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-10 w-24 bg-surface-container-highest rounded-full flex-shrink-0" />
          ))}
        </div>

        {/* Product Grid Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-24">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
            <div key={i} className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/10 aspect-[4/3] flex flex-col pt-10 relative">
              <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-surface-container-highest" />
              <div className="absolute top-4 right-4 h-6 w-16 rounded-full bg-surface-container-highest" />
              <div className="mt-auto flex flex-col gap-2">
                <div className="h-4 w-3/4 bg-surface-container-highest rounded-md" />
                <div className="h-5 w-1/2 bg-surface-container-highest rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart Skeleton */}
      <aside className="w-96 bg-surface-container flex flex-col shadow-[-4px_0_24px_rgba(0,0,0,0.02)] z-10">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
          <div className="h-6 w-32 bg-surface-container-highest rounded-md" />
          <div className="h-6 w-8 bg-surface-container-highest rounded-md" />
        </div>
        
        <div className="flex-1 p-6 flex flex-col gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-2xl bg-surface-container-highest" />
              <div className="flex-1 flex flex-col gap-2">
                <div className="h-4 w-3/4 bg-surface-container-highest rounded-md" />
                <div className="h-4 w-1/4 bg-surface-container-highest rounded-md" />
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-outline-variant/10 bg-surface-container-lowest flex flex-col gap-4">
          <div className="h-6 w-full bg-surface-container-highest rounded-md" />
          <div className="h-8 w-full bg-surface-container-highest rounded-md" />
          <div className="h-16 w-full rounded-2xl bg-surface-container-highest" />
        </div>
      </aside>
    </div>
  );
}
