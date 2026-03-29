import { Sidebar } from "@/components/layout/Sidebar";
import { getDailyRecords } from "@/actions/records";
import { RecordsDashboard } from "@/components/records/RecordsDashboard";

export default async function RecordsPage() {
  const records = await getDailyRecords();

  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold border-b border-transparent">
        <div className="flex items-center gap-8 w-2/3">
          <h1 className="text-xl font-black text-on-surface tracking-tight truncate">Record History</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] flex overflow-hidden w-full">
        <RecordsDashboard initialRecords={records} />
      </main>
    </>
  );
}
