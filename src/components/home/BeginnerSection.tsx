import Link from "next/link";

export default function BeginnerSection() {
  return (
    <section className="section" style={{ background: "var(--color-cream)" }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.5rem",
        }}
          className="beginner-grid"
        >
          {/* Ny i golf? */}
          <div style={{
            position: "relative",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            minHeight: "280px",
            background: "var(--color-deep)",
          }}>
            <img
              src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80"
              alt="Nybörjare golfare i solnedgång"
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover", opacity: 0.45,
              }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(9,43,35,0.85) 0%, rgba(9,43,35,0.4) 100%)",
            }} />
            <div style={{ position: "relative", zIndex: 1, padding: "2.5rem" }}>
              <h3 style={{ color: "var(--color-cream)", marginBottom: "0.75rem", fontSize: "1.5rem" }}>
                Ny i golf?
              </h3>
              <p style={{ color: "rgba(247,243,234,0.75)", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "1.5rem", maxWidth: "280px" }}>
                Hitta den rätta nybörjarkursen, förstå Green Card och hitta klubben som välkomnar dig – oavsett ålder och bakgrund.
              </p>
              <Link href="/nybörjare" className="btn btn-primary btn-sm">
                Ny i golf?
              </Link>
            </div>
          </div>

          {/* Är du golfklubb? */}
          <div style={{
            position: "relative",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            minHeight: "280px",
            background: "var(--color-sage)",
          }}>
            <img
              src="https://images.unsplash.com/photo-1592919505780-303950717480?w=800&q=80"
              alt="Golfklubb proffesionell"
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover", opacity: 0.35,
              }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(9,43,35,0.75) 0%, rgba(9,43,35,0.3) 100%)",
            }} />
            <div style={{ position: "relative", zIndex: 1, padding: "2.5rem" }}>
              <h3 style={{ color: "var(--color-cream)", marginBottom: "0.75rem", fontSize: "1.5rem" }}>
                Är du golfklubb?
              </h3>
              <p style={{ color: "rgba(247,243,234,0.75)", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "1.5rem", maxWidth: "280px" }}>
                Nu är det enklare än någonsin att hitta och höja antalet aktiva golfspelere på din bana. Vi vill vara din partner.
              </p>
              <Link href="/dashboard" className="btn btn-sm" style={{
                background: "rgba(247,243,234,0.12)",
                color: "var(--color-cream)",
                border: "1px solid rgba(247,243,234,0.3)",
              }}>
                Är du golfklubb?
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .beginner-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
