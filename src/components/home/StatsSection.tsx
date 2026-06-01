const stats = [
  { value: "850+", label: "Klubbar" },
  { value: "25 000+", label: "Medlemmar" },
  { value: "15 000+", label: "Nya golfare" },
  { value: "120 000+", label: "Besökare" },
];

export default function StatsSection() {
  return (
    <section style={{
      background: "var(--color-cream)",
      borderTop: "1px solid var(--color-border)",
      borderBottom: "1px solid var(--color-border)",
      padding: "3rem 0",
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "2rem",
          textAlign: "center",
        }}
          className="stats-grid"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                color: "var(--color-gold)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: "0.9rem",
                color: "var(--color-muted)",
                marginTop: "0.375rem",
                fontWeight: 500,
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
