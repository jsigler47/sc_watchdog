import { ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8 shadow-lg">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="bg-blue-600 p-2.5 rounded-lg shadow-md">
            <ShieldCheck className="w-7 h-7 text-white" strokeWidth={1.75} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Smith County Watchdog
          </h1>
        </div>
        <div className="sm:ml-2 sm:border-l sm:border-slate-600 sm:pl-4">
          <p className="text-slate-300 text-sm sm:text-base leading-snug">
            Transparency in local governance starts here.
          </p>
        </div>
      </div>
    </header>
  );
}
