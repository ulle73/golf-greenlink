const steps = [
  {
    number: "01",
    title: "Sök efter klubb",
    description: "Ange din ort, region eller klubbnamn. Filtrera efter avstånd, pris, väntetid och typer av medlemskap.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Jämför klubbar",
    description: "Lägg upp till fyra klubbar i vår jämförelsevy. Se priser, anläggningar och väntetider sida vid sida.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="18" rx="1"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Anmäl intresse",
    description: "Skicka en intresseanmälan direkt till klubben. Inga mellanhänder – du hör av dem inom kort.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.63 2 2 0 0 1 3.58 1.44h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.05 6.05l1.82-1.82a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="section" style={{ background: "var(--color-cream)" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Så fungerar det</p>
          <h2>Från sökning till medlemskap på tre steg</h2>
          <p style={{ color: "var(--color-muted)", maxWidth: "480px", margin: "0.75rem auto 0" }}>
            GreenLink gör det enkelt att hitta din nästa golfklubb – utan att behöva ringa runt eller gissa.
          </p>
        </div>

        {/* Steps */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "2rem",
          position: "relative",
        }}
          className="steps-grid"
        >
          {/* Connector line */}
          <div style={{
            position: "absolute",
            top: "2rem",
            left: "calc(16.66% + 2rem)",
            right: "calc(16.66% + 2rem)",
            height: "1px",
            background: "var(--color-border)",
            zIndex: 0,
          }} className="steps-connector" />

          {steps.map((step, i) => (
            <div key={i} style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
              {/* Number circle */}
              <div style={{
                width: "4rem",
                height: "4rem",
                borderRadius: "50%",
                background: i === 0 ? "var(--color-primary)" : "var(--color-cream)",
                border: i === 0 ? "none" : "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
                color: i === 0 ? "white" : "var(--color-primary)",
                boxShadow: i === 0 ? "0 4px 16px rgba(15,90,67,0.25)" : "none",
              }}>
                {step.icon}
              </div>

              <p style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "var(--color-gold)",
                marginBottom: "0.5rem",
              }}>
                STEG {step.number}
              </p>
              <h3 style={{ marginBottom: "0.75rem", fontSize: "1.1rem" }}>{step.title}</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--color-muted)", lineHeight: 1.6 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .steps-grid { grid-template-columns: 1fr !important; }
          .steps-connector { display: none !important; }
        }
      `}</style>
    </section>
  );
}
