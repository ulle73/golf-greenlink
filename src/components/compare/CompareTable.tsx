"use client";

import type { GreenLinkClub } from "@/lib/types";
import { removeFromCompare } from "@/lib/compare-store";
import Link from "next/link";

interface CompareTableProps {
  clubs: GreenLinkClub[];
}

export default function CompareTable({ clubs }: CompareTableProps) {
  if (clubs.length === 0) return null;

  return (
    <div style={{ overflowX: "auto", paddingBottom: "2rem" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "800px" }}>
        
        {/* Headers */}
        <thead>
          <tr>
            <th style={{ width: "20%", padding: "1.5rem 1rem", borderBottom: "2px solid var(--color-border)" }}></th>
            {clubs.map(club => (
              <th key={club.id} style={{ width: `${80 / clubs.length}%`, padding: "1.5rem 1rem", borderBottom: "2px solid var(--color-border)", verticalAlign: "bottom" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-start" }}>
                  {/* Remove btn */}
                  <button 
                    onClick={() => removeFromCompare(club.id)}
                    style={{ background: "none", border: "none", color: "var(--color-muted)", fontSize: "0.75rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", padding: 0 }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                    Ta bort
                  </button>
                  {/* Club details */}
                  <Link href={`/klubbar/${club.slug}`} style={{ textDecoration: "none" }}>
                    <div style={{ width: "100%", height: "120px", background: "var(--color-sage)", borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: "0.5rem" }}>
                      {(club.heroImage || club.images?.[0]?.url) ? (
                        <img src={club.heroImage || club.images![0].url} alt={club.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-muted)", fontSize: "0.75rem" }}>Ingen bild</div>
                      )}
                    </div>
                    <h3 style={{ fontSize: "1.1rem", color: "var(--color-deep)", margin: 0, textAlign: "left" }}>{club.name}</h3>
                  </Link>
                </div>
              </th>
            ))}
          </tr>
        </thead>

        {/* Body rows */}
        <tbody>
          <Row label="Plats" values={clubs.map(c => [c.city, c.region].filter(Boolean).join(", ") || "Okänd")} />
          <Row label="Pris från" values={clubs.map(c => c.priceFrom ? <strong style={{ color: "var(--color-primary)" }}>{c.priceFrom.toLocaleString("sv-SE")} kr/år</strong> : "Okänt")} />
          <Row label="Väntetid" values={clubs.map(c => c.waitingListStatus === "ingen" ? "Ingen" : c.waitingListMonths != null ? `Ca ${c.waitingListMonths} mån` : "Okänd")} />
          <Row label="Antal hål" values={clubs.map(c => c.holes ? `${c.holes} hål` : "Okänt")} />
          
          {/* Memberships */}
          <Row label="Nybörjarkurs" values={clubs.map(c => <Check active={c.hasBeginnerCourses} />)} />
          <Row label="Familjemedlemskap" values={clubs.map(c => <Check active={c.hasFamilyMembership} />)} />
          <Row label="Juniorverksamhet" values={clubs.map(c => <Check active={c.hasJuniorProgram} />)} />
          
          {/* Facilities */}
          <Row label="Driving Range" values={clubs.map(c => <Check active={c.practiceFacilities?.drivingRange} />)} />
          <Row label="Restaurang" values={clubs.map(c => <Check active={c.hasRestaurant} />)} />
          
          {/* Action row */}
          <tr>
            <td style={{ padding: "2rem 1rem" }}></td>
            {clubs.map(club => (
              <td key={`cta-${club.id}`} style={{ padding: "2rem 1rem", textAlign: "left" }}>
                <Link href={`/anmal-intresse/${club.slug}`} className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Anmäl intresse
                </Link>
              </td>
            ))}
          </tr>
        </tbody>

      </table>
    </div>
  );
}

function Row({ label, values }: { label: string; values: React.ReactNode[] }) {
  return (
    <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
      <td style={{ padding: "1.25rem 1rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--color-muted)", verticalAlign: "top" }}>
        {label}
      </td>
      {values.map((v, i) => (
        <td key={i} style={{ padding: "1.25rem 1rem", fontSize: "0.95rem", color: "var(--color-charcoal)", verticalAlign: "top" }}>
          {v}
        </td>
      ))}
    </tr>
  );
}

function Check({ active }: { active?: boolean | null }) {
  if (active === true) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>;
  }
  if (active === false) {
    return <span style={{ color: "var(--color-muted)", fontSize: "0.9rem" }}>Nej</span>;
  }
  return <span style={{ color: "var(--color-muted)", fontSize: "0.9rem" }}>—</span>;
}
