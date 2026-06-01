"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getClubs, getRegions } from "@/lib/data";
import { applyAllFilters, defaultFilters } from "@/lib/search";
import type { ClubFilters, GreenLinkClub, SortOption } from "@/lib/types";
import ClubCard from "@/components/clubs/ClubCard";
import FilterSidebar from "@/components/clubs/FilterSidebar";

function DirectoryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [clubs, setClubs] = useState<GreenLinkClub[]>([]);
  const [regions, setRegions] = useState<string[]>([]);
  
  const [filters, setFilters] = useState<ClubFilters>(defaultFilters);
  const [sort, setSort] = useState<SortOption>("name_asc");

  useEffect(() => {
    const all = getClubs();
    setClubs(all);
    setRegions(getRegions());
    
    // Initialize filters from URL params
    const q = searchParams.get("q") || "";
    const filterParam = searchParams.get("filter");
    
    setFilters(prev => ({
      ...prev,
      query: q,
      beginnerFriendly: filterParam === "beginner" || prev.beginnerFriendly,
      noWaitingList: filterParam === "nowaiting" || prev.noWaitingList,
    }));
  }, [searchParams]);

  const filteredClubs = applyAllFilters(clubs, filters, sort);

  return (
    <div style={{ padding: "3rem 0", background: "var(--color-cream)" }}>
      <div className="container">
        
        {/* Header & Main Search Bar */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h1 style={{ marginBottom: "1.5rem" }}>Hitta golfklubb</h1>
          <div style={{ display: "flex", gap: "1rem", maxWidth: "600px" }}>
            <div style={{ position: "relative", flex: 1 }}>
              <svg 
                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="2"
                style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)" }}
              >
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input 
                type="text" 
                className="input" 
                placeholder="Sök på klubbnamn, ort eller region..." 
                style={{ paddingLeft: "2.5rem" }}
                value={filters.query}
                onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
              />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }} className="directory-layout">
          
          {/* Sidebar */}
          <div style={{ flex: "0 0 280px" }} className="sidebar-col">
            <FilterSidebar filters={filters} onChange={setFilters} regions={regions} />
          </div>

          {/* Main Content */}
          <div style={{ flex: 1 }}>
            
            {/* Sort Bar */}
            <div style={{ 
              display: "flex", justifyContent: "space-between", alignItems: "center", 
              marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" 
            }}>
              <p style={{ color: "var(--color-muted)", fontSize: "0.9rem", margin: 0 }}>
                Visar <strong style={{ color: "var(--color-charcoal)" }}>{filteredClubs.length}</strong> klubbar
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <label htmlFor="sort" style={{ margin: 0, fontSize: "0.85rem", color: "var(--color-muted)", fontWeight: 400 }}>Sortera på:</label>
                <select 
                  id="sort" 
                  className="input select" 
                  style={{ width: "auto", padding: "0.4rem 2.5rem 0.4rem 0.75rem", fontSize: "0.85rem", minHeight: "auto" }}
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                >
                  <option value="name_asc">Namn (A-Ö)</option>
                  <option value="price_asc">Pris (Lägst först)</option>
                  <option value="price_desc">Pris (Högst först)</option>
                  <option value="holes_desc">Antal hål (Flest först)</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredClubs.length > 0 ? (
              <div style={{ 
                display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" 
              }}>
                {filteredClubs.map(club => (
                  <ClubCard key={club.id} club={club} />
                ))}
              </div>
            ) : (
              <div style={{ 
                padding: "4rem 2rem", textAlign: "center", background: "var(--color-white)", 
                borderRadius: "var(--radius-lg)", border: "1px dashed var(--color-border)" 
              }}>
                <div style={{ 
                  width: "3rem", height: "3rem", borderRadius: "50%", background: "var(--color-cream-dark)", 
                  display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", color: "var(--color-muted)"
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                  </svg>
                </div>
                <h3>Inga klubbar hittades</h3>
                <p style={{ color: "var(--color-muted)", marginTop: "0.5rem", marginBottom: "1.5rem" }}>
                  Din sökning eller dina filter gav inga träffar. Prova att ändra sökkriterierna.
                </p>
                <button 
                  className="btn btn-outline"
                  onClick={() => {
                    setFilters(defaultFilters);
                    setSort("name_asc");
                  }}
                >
                  Rensa alla filter
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .directory-layout { flex-direction: column; }
          .sidebar-col { flex: none !important; width: 100%; }
        }
      `}</style>
    </div>
  );
}

export default function DirectoryPage() {
  return (
    <Suspense fallback={<div className="container section">Laddar klubbar...</div>}>
      <DirectoryContent />
    </Suspense>
  );
}
