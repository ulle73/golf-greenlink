"use client";

import { useState } from "react";
import type { ClubFilters } from "@/lib/types";

interface FilterSidebarProps {
  filters: ClubFilters;
  onChange: (newFilters: ClubFilters) => void;
  regions: string[];
}

export default function FilterSidebar({ filters, onChange, regions }: FilterSidebarProps) {
  const [open, setOpen] = useState(false);

  const update = (key: keyof ClubFilters, value: any) => {
    onChange({ ...filters, [key]: value });
  };

  const handleReset = () => {
    onChange({
      query: "",
      region: "",
      membershipType: "",
      priceMax: null,
      beginnerFriendly: false,
      familyMembership: false,
      juniorProgram: false,
      payAndPlay: false,
      noWaitingList: false,
      holes: "",
    });
  };

  return (
    <>
      <button 
        className="btn btn-outline mobile-filter-btn" 
        onClick={() => setOpen(!open)}
        style={{ width: "100%", marginBottom: "1rem", display: "none" }}
      >
        {open ? "Dölj filter" : "Visa filter"}
      </button>

      <aside className={`filter-sidebar ${open ? "open" : ""}`} style={{
        background: "var(--color-white)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.5rem",
        position: "sticky",
        top: "80px",
        height: "max-content",
        maxHeight: "calc(100vh - 100px)",
        overflowY: "auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.125rem", margin: 0 }}>Filtrera</h3>
          <button 
            onClick={handleReset} 
            style={{ 
              background: "none", border: "none", color: "var(--color-muted)", 
              fontSize: "0.8rem", cursor: "pointer", textDecoration: "underline" 
            }}
          >
            Återställ
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Region */}
          <div>
            <label htmlFor="region">Region</label>
            <select 
              id="region" 
              className="input select" 
              value={filters.region} 
              onChange={(e) => update("region", e.target.value)}
            >
              <option value="">Hela Sverige</option>
              {regions.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          {/* Membership Type */}
          <div>
            <label htmlFor="membership">Medlemskapstyp</label>
            <select 
              id="membership" 
              className="input select" 
              value={filters.membershipType} 
              onChange={(e) => update("membershipType", e.target.value)}
            >
              <option value="">Alla typer</option>
              <option value="fullMedlemskap">Fullmedlemskap</option>
              <option value="distansMedlemskap">Distansmedlemskap</option>
              <option value="familjeMedlemskap">Familjemedlemskap</option>
              <option value="juniorMedlemskap">Juniormedlemskap</option>
              <option value="nybörjarkurs">Nybörjarkurs</option>
              <option value="payAndPlay">Pay & Play</option>
            </select>
          </div>

          <hr className="divider" style={{ margin: "0" }} />

          {/* Max Price */}
          <div>
            <label htmlFor="priceMax">Maxpris per år: {filters.priceMax ? `${filters.priceMax} kr` : "Obegränsat"}</label>
            <input 
              id="priceMax" 
              type="range" 
              min="0" 
              max="50000" 
              step="1000"
              value={filters.priceMax ?? 50000}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                update("priceMax", val >= 50000 ? null : val);
              }}
              style={{ width: "100%", accentColor: "var(--color-primary)" }}
            />
          </div>

          <hr className="divider" style={{ margin: "0" }} />

          {/* Checkboxes */}
          <div>
            <label style={{ marginBottom: "0.75rem" }}>Egenskaper</label>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label className="checkbox-row">
                <input 
                  type="checkbox" 
                  checked={filters.noWaitingList} 
                  onChange={(e) => update("noWaitingList", e.target.checked)}
                />
                Utan väntelista
              </label>
              <label className="checkbox-row">
                <input 
                  type="checkbox" 
                  checked={filters.beginnerFriendly} 
                  onChange={(e) => update("beginnerFriendly", e.target.checked)}
                />
                Nybörjarvänlig
              </label>
              <label className="checkbox-row">
                <input 
                  type="checkbox" 
                  checked={filters.familyMembership} 
                  onChange={(e) => update("familyMembership", e.target.checked)}
                />
                Familjemedlemskap
              </label>
              <label className="checkbox-row">
                <input 
                  type="checkbox" 
                  checked={filters.juniorProgram} 
                  onChange={(e) => update("juniorProgram", e.target.checked)}
                />
                Juniorverksamhet
              </label>
            </div>
          </div>

          {/* Holes */}
          <div>
            <label htmlFor="holes">Antal hål</label>
            <select 
              id="holes" 
              className="input select" 
              value={filters.holes} 
              onChange={(e) => update("holes", e.target.value)}
            >
              <option value="">Alla</option>
              <option value="9">9 hål</option>
              <option value="18">18 hål</option>
              <option value="27">27 hål</option>
              <option value="36">36 hål</option>
            </select>
          </div>
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          .mobile-filter-btn { display: block !important; }
          .filter-sidebar { display: none; }
          .filter-sidebar.open { display: block; position: static; max-height: none; margin-bottom: 2rem; }
        }
      `}</style>
    </>
  );
}
