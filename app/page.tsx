"use client";

import { useState, useMemo } from "react";
import agendasData from "@/data/agendas.json";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import SectionGrid from "@/components/SectionGrid";
import Footer from "@/components/Footer";
import { SearchX } from "lucide-react";

interface AgendaItem {
  name: string;
  url: string;
}

interface AgendaSection {
  section: string;
  icon: string;
  items: AgendaItem[];
}

const agendas = agendasData as AgendaSection[];

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return agendas;
    const q = query.trim().toLowerCase();
    return agendas
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          item.name.toLowerCase().includes(q)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [query]);

  const totalItems = agendas.reduce((sum, s) => sum + s.items.length, 0);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 pb-24">
        {/* Search + count row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8">
          <SearchBar value={query} onChange={setQuery} />
          <p className="text-sm text-slate-500 flex-shrink-0">
            {query.trim() ? (
              <>
                Showing{" "}
                <span className="font-semibold text-slate-700">
                  {filtered.reduce((sum, s) => sum + s.items.length, 0)}
                </span>{" "}
                of {totalItems} entities
              </>
            ) : (
              <>
                <span className="font-semibold text-slate-700">{totalItems}</span>{" "}
                entities tracked
              </>
            )}
          </p>
        </div>

        {/* Sections */}
        {filtered.length > 0 ? (
          <div className="flex flex-col gap-10">
            {filtered.map((section) => (
              <SectionGrid
                key={section.section}
                section={section.section}
                icon={section.icon}
                items={section.items}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <div className="bg-slate-200 rounded-full p-4">
              <SearchX className="w-8 h-8 text-slate-500" />
            </div>
            <div>
              <p className="text-slate-600 font-semibold text-lg">No results found</p>
              <p className="text-slate-400 text-sm mt-1">
                No entities match &ldquo;{query}&rdquo;. Try a different name.
              </p>
            </div>
            <button
              onClick={() => setQuery("")}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium underline underline-offset-2 transition"
            >
              Clear search
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
