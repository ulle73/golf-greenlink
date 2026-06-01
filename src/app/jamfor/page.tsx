"use client";

import { useEffect, useState } from "react";
import { getClubs } from "@/lib/data";
import { getCompareIds } from "@/lib/compare-store";
import type { GreenLinkClub } from "@/lib/types";
import CompareTable from "@/components/compare/CompareTable";
import Link from "next/link";

export default function ComparePage() {
  const [clubs, setClubs] = useState<GreenLinkClub[]>([]);
  const [allClubs, setAllClubs] = useState<GreenLinkClub[]>([]);

  useEffect(() => {
    const all = getClubs();
    setAllClubs(all);
    
    const update = () => {
      const ids = getCompareIds();
      setClubs(all.filter(c => ids.includes(c.id)));
    };
    
    update();
    window.addEventListener("greenlink:compare-updated", update);
    return () => window.removeEventListener("greenlink:compare-updated", update);
  }, []);

  return (
    <div style={{ padding: "4rem 0 6rem", background: "var(--color-cream)", minHeight: "calc(100vh - 300px)" }}>
      <div className="container">
        
        <div style={{ marginBottom: "3rem" }}>
          <h1 style={{ marginBottom: "1rem" }}>Jämför golfklubbar</h1>
          <p style={{ color: "var(--color-charcoal)", fontSize: "1.1rem", maxWidth: "600px" }}>
            Ställ klubbarna sida vid sida för att jämföra priser, avgifter, anläggningar och väntetider.
          </p>
        </div>

        {clubs.length > 0 ? (
          <div className="card" style={{ background: "var(--color-white)" }}>
            <CompareTable clubs={clubs} />
          </div>
        ) : (
          <div style={{ 
            padding: "5rem 2rem", textAlign: "center", background: "var(--color-white)", 
            borderRadius: "var(--radius-lg)", border: "1px dashed var(--color-border)" 
          }}>
            <div style={{ 
              width: "4rem", height: "4rem", borderRadius: "50%", background: "var(--color-cream-dark)", 
              display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "var(--color-muted)"
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="18" rx="1"/>
              </svg>
            </div>
            <h2>Inga klubbar valda för jämförelse</h2>
            <p style={{ color: "var(--color-muted)", marginTop: "0.5rem", marginBottom: "2rem", fontSize: "1.05rem" }}>
              Gå till klubbkatalogen och klicka på "Jämför" för att lägga till klubbar här. Du kan jämföra upp till 4 klubbar samtidigt.
            </p>
            <Link href="/klubbar" className="btn btn-primary">
              Hitta klubbar att jämföra
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}
