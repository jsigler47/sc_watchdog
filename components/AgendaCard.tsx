import { ExternalLink, AlertCircle } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface AgendaCardProps {
  name: string;
  url: string;
  Icon: LucideIcon;
}

export default function AgendaCard({ name, url, Icon }: AgendaCardProps) {
  const isPlaceholder = url === "#";

  if (isPlaceholder) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 opacity-60 cursor-not-allowed select-none">
        <div className="flex-shrink-0 text-slate-400">
          <Icon className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <span className="flex-1 text-sm font-medium text-slate-500 leading-snug">
          {name}
        </span>
        <AlertCircle className="w-4 h-4 flex-shrink-0 text-slate-400" />
      </div>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-4 shadow-sm hover:border-blue-400 hover:bg-blue-50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-all duration-150 border-l-4 border-l-blue-500"
    >
      <div className="flex-shrink-0 text-blue-600 group-hover:text-blue-700 transition-colors">
        <Icon className="w-5 h-5" strokeWidth={1.75} />
      </div>
      <span className="flex-1 text-sm font-medium text-slate-700 group-hover:text-blue-800 leading-snug transition-colors">
        {name}
      </span>
      <ExternalLink className="w-4 h-4 flex-shrink-0 text-slate-400 group-hover:text-blue-500 transition-colors" />
    </a>
  );
}
