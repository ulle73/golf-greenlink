"use client";

import type { GreenLinkClub } from "@/lib/types";
import { toggleCompare, isInCompare } from "@/lib/compare-store";
import { useState, useEffect } from "react";

interface KeyFactsProps {
  club: GreenLinkClub;
}

export default function KeyFacts({ club }: KeyFactsProps) {
  const [inCompare, setInCompare] = useState(false);

  useEffect(() => {
    setInCompare(isInCompare(club.id));
    
    const handleUpdate = () => setInCompare(isInCompare(club.id));
    window.addEventListener("greenlink:compare-updated", handleUpdate);
    return () => window.removeEventListener("greenlink:compare-updated", handleUpdate);
  }, [club.id]);

  const handleCompareClick = () => {
    const { added, full } = toggleCompare(club.id);
    if (full) alert("Du kan max jämföra 4 klubbar samtidigt.");
  };

  return (
    <div className="card" style={{ padding: "2rem", marginTop: "-3rem", position: "relative", zIndex: 10 }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "2rem" }}>
        
        {/* Main facts */}
        <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
          
          <div>
            <p className="eyebrow" style={{ color: "var(--color-muted)", marginBottom: "0.25rem" }}>Pris från</p>
            <div style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--color-primary)", lineHeight: 1 }}>
              {club.priceFrom ? `${club.priceFrom.toLocaleString("sv-SE")} kr` : "Okänt"}
            </div>
          </div>

          <div>
            <p className="eyebrow" style={{ color: "var(--color-muted)", marginBottom: "0.25rem" }}>Antal hål</p>
            <div style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--color-charcoal)", lineHeight: 1 }}>
              {club.holes || "Okänt"}
            </div>
            {club.par && <div style={{ fontSize: "0.85rem", color: "var(--color-muted)", marginTop: "0.25rem" }}>Par {club.par}</div>}
          </div>

          <div>
            <p className="eyebrow" style={{ color: "var(--color-muted)", marginBottom: "0.25rem" }}>Väntelista</p>
            <div style={{ fontSize: "1.25rem", fontWeight: 600, color: "var(--color-charcoal)", lineHeight: 1.4 }}>
              {club.waitingListStatus === "ingen" && "Ingen väntelista"}
              {club.waitingListStatus === "kort" && "Kort väntelista"}
              {club.waitingListStatus === "medel" && "Väntelista finns"}
              {club.waitingListStatus === "lång" && "Lång väntelista"}
              {!club.waitingListStatus && "Okänt"}
            </div>
            {club.waitingListMonths != null && (
              <div style={{ fontSize: "0.85rem", color: "var(--color-muted)", marginTop: "0.25rem" }}>
                Ca {club.waitingListMonths} mån
              </div>
            )}
          </div>

        </div>

        {/* Compare CTA */}
        <div>
          <button 
            className="btn btn-outline" 
            onClick={handleCompareClick}
            style={{ 
              borderColor: inCompare ? "var(--color-primary)" : "var(--color-border)",
              background: inCompare ? "var(--color-green-light)" : "transparent"
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="18" rx="1"/>
            </svg>
            {inCompare ? "Ligger i jämför" : "Jämför klubb"}
          </button>
        </div>

      </div>

    </div>
  );
}
