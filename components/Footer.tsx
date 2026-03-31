import { Flag, PlusCircle } from "lucide-react";

const CONTACT_EMAIL = "jsigler47@gmail.com";

const brokenLinkHref = `mailto:${CONTACT_EMAIL}?subject=Broken%20Link%20Report%20-%20Watchdog&body=Please%20describe%20the%20broken%20link%3A%0A%0AEntity%20name%3A%20%0APage%20URL%3A%20`;

const missingLinkHref = `mailto:${CONTACT_EMAIL}?subject=Missing%20Link%20Suggestion%20-%20Watchdog&body=Please%20provide%20the%20details%20below%3A%0A%0AEntity%20name%3A%20%0AAgenda%20URL%3A%20`;

export default function Footer() {
  return (
    <footer className="sticky bottom-0 z-10 bg-slate-800 border-t border-slate-700 shadow-[0_-2px_12px_rgba(0,0,0,0.25)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-slate-400 text-xs hidden sm:block">
          Smith County Watchdog &mdash; Public records access made easy.
        </p>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end">
          <a
            href={brokenLinkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-slate-700 hover:bg-red-700 border border-slate-600 hover:border-red-600 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <Flag className="w-3.5 h-3.5 flex-shrink-0" />
            Report Broken Link
          </a>
          <a
            href={missingLinkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 hover:bg-blue-500 border border-blue-500 hover:border-blue-400 px-3 py-1.5 text-xs font-medium text-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <PlusCircle className="w-3.5 h-3.5 flex-shrink-0" />
            Suggest Missing Link
          </a>
        </div>
      </div>
    </footer>
  );
}
