import type { GreenLinkClub } from "@/lib/types";

export default function MembershipTable({ club }: { club: GreenLinkClub }) {
  const prices = club.membershipPrices;

  if (!prices || prices.length === 0) {
    return (
      <div style={{
        padding: "2rem",
        background: "var(--color-cream-dark)",
        borderRadius: "var(--radius-lg)",
        textAlign: "center",
        border: "1px dashed var(--color-border)"
      }}>
        <p style={{ color: "var(--color-muted)", margin: 0 }}>
          Inga medlemskapspriser finns registrerade för denna klubb ännu.
        </p>
      </div>
    );
  }

  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div style={{ padding: "1.5rem 1.5rem 1rem", borderBottom: "1px solid var(--color-border)", background: "var(--color-cream)" }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem" }}>Medlemskap & Priser</h3>
      </div>
      
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--color-border)", textAlign: "left" }}>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: 600, color: "var(--color-muted)" }}>Typ</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: 600, color: "var(--color-muted)" }}>Information</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: 600, color: "var(--color-muted)", textAlign: "right" }}>Pris per år</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((p, i) => (
              <tr key={i} style={{ borderBottom: i === prices.length - 1 ? "none" : "1px solid var(--color-border)" }}>
                <td style={{ padding: "1.25rem 1.5rem", fontWeight: 500, color: "var(--color-charcoal)" }}>
                  {p.label}
                </td>
                <td style={{ padding: "1.25rem 1.5rem", color: "var(--color-muted)", fontSize: "0.9rem" }}>
                  {p.notes || "—"}
                </td>
                <td style={{ padding: "1.25rem 1.5rem", textAlign: "right", fontWeight: 600, color: "var(--color-deep)", fontSize: "1.1rem" }}>
                  {p.pricePerYear ? `${p.pricePerYear.toLocaleString("sv-SE")} kr` : "Kontakta klubb"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
