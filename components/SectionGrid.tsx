import { Gavel, Building2, School, MapPin, LucideIcon } from "lucide-react";
import AgendaCard from "./AgendaCard";

const iconMap: Record<string, LucideIcon> = {
  Gavel,
  Building2,
  School,
  MapPin,
};

interface Item {
  name: string;
  url: string;
}

interface SectionGridProps {
  section: string;
  icon: string;
  items: Item[];
}

export default function SectionGrid({ section, icon, items }: SectionGridProps) {
  const SectionIcon = iconMap[icon] ?? MapPin;

  return (
    <section>
      <div className="flex items-center gap-2.5 mb-4">
        <div className="bg-slate-100 p-1.5 rounded-md">
          <SectionIcon className="w-4 h-4 text-slate-600" strokeWidth={1.75} />
        </div>
        <h2 className="text-base font-semibold text-slate-700 uppercase tracking-wider">
          {section}
        </h2>
        <span className="ml-auto text-xs text-slate-400 font-medium">
          {items.length} {items.length === 1 ? "entity" : "entities"}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((item) => (
          <AgendaCard
            key={item.name}
            name={item.name}
            url={item.url}
            Icon={SectionIcon}
          />
        ))}
      </div>
    </section>
  );
}
