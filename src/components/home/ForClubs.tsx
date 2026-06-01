import Link from "next/link";

const benefits = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Nå fler potentiella medlemmar",
    description: "Tusentals golfare letar aktivt efter sin nästa klubb. Syns du här, syns du hos dem.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: "Ta emot kvalificerade leads",
    description: "Golfare som anmäler intresse via GreenLink vet vad de söker. Du slipper kalla samtal.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    title: "Hantera din profil enkelt",
    description: "Uppdatera priser, väntelista och nybörjarkurser i ett och samma dashboard.",
  },
];

export default function ForClubs() {
  return (
    <section className="section" style={{ background: "var(--color-deep)" }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}
          className="forclubs-grid"
        >
          {/* Left: text */}
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>För golfklubbar</p>
            <h2 style={{ color: "var(--color-cream)", marginBottom: "1rem" }}>
              Attrahera nya medlemmar med GreenLink
            </h2>
            <p style={{ color: "rgba(247,243,234,0.7)", lineHeight: 1.7, marginBottom: "2rem" }}>
              GreenLink är en neutral plattform som hjälper svenska golfare att hitta rätt klubb. Din klubb kan lista sig gratis – och uppgradera till premium för maximal synlighet.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
              {benefits.map((b, i) => (
                <div key={i} style={{ display: "flex", gap: "1rem" }}>
                  <div style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "var(--radius-md)",
                    background: "rgba(200,169,106,0.12)",
                    border: "1px solid rgba(200,169,106,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-gold)",
                    flexShrink: 0,
                  }}>
                    {b.icon}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: "var(--color-cream)", marginBottom: "0.25rem", fontSize: "0.95rem" }}>
                      {b.title}
                    </p>
                    <p style={{ fontSize: "0.875rem", color: "rgba(247,243,234,0.6)", lineHeight: 1.5 }}>
                      {b.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <Link href="/dashboard" className="btn btn-primary">
                Registrera din klubb
              </Link>
              <Link href="/dashboard#premium" className="btn btn-sm" style={{
                background: "rgba(247,243,234,0.06)",
                color: "var(--color-cream)",
                border: "1px solid rgba(247,243,234,0.18)",
                padding: "0.75rem 1.5rem",
              }}>
                Se premiumpaketen
              </Link>
            </div>
          </div>

          {/* Right: mock stats card */}
          <div>
            <div className="card" style={{ padding: "1.75rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1.25rem" }}>
                Dashboard-preview
              </p>
              {[
                { label: "Profilvisningar denna månad", value: "1 247", change: "+18%" },
                { label: "Intresseanmälningar", value: "34", change: "+42%" },
                { label: "Konverteringsgrad", value: "2.7%", change: "+0.4%" },
              ].map((stat) => (
                <div key={stat.label} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.875rem 0",
                  borderBottom: "1px solid var(--color-cream-dark)",
                }}>
                  <span style={{ fontSize: "0.875rem", color: "var(--color-charcoal)" }}>{stat.label}</span>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--color-deep)" }}>{stat.value}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--color-primary)", fontWeight: 500 }}>{stat.change}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: "1.25rem" }}>
                <Link href="/dashboard" className="btn btn-outline btn-sm" style={{ width: "100%", justifyContent: "center" }}>
                  Öppna dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .forclubs-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
