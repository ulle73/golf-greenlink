"use client";

import Link from "next/link";

const footerLinks = {
  "Golfklubbar": [
    { href: "/klubbar", label: "Hitta klubbar" },
    { href: "/jamfor", label: "Jämför klubbar" },
    { href: "/klubbar?filter=beginner", label: "Nybörjarvänliga klubbar" },
    { href: "/klubbar?filter=nowaiting", label: "Utan väntelista" },
  ],
  "Om golf": [
    { href: "/nybörjare", label: "Ny i golf?" },
    { href: "/nybörjare#green-card", label: "Vad är Green Card?" },
    { href: "/nybörjare#membership-types", label: "Typer av medlemskap" },
    { href: "/nybörjare#handicap", label: "Handikapp förklarat" },
  ],
  "För klubbar": [
    { href: "/dashboard", label: "Klubb-dashboard" },
    { href: "/dashboard#register", label: "Registrera din klubb" },
    { href: "/dashboard#premium", label: "Premiumprofil" },
    { href: "/dashboard#leads", label: "Ta emot leads" },
  ],
};

export default function Footer() {
  return (
    <footer style={{
      background: "var(--color-deep)",
      color: "var(--color-cream)",
      paddingTop: "4rem",
      paddingBottom: "2rem",
    }}>
      <div className="container">
        {/* Top grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.5fr repeat(3, 1fr)",
          gap: "3rem",
          paddingBottom: "3rem",
          borderBottom: "1px solid rgba(247,243,234,0.12)",
        }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginBottom: "1rem" }}>
              <span style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-cream)", letterSpacing: "-0.03em" }}>
                GreenLink
              </span>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--color-gold)", display: "inline-block", marginBottom: 3 }} />
            </div>
            <p style={{ fontSize: "0.875rem", color: "rgba(247,243,234,0.65)", lineHeight: 1.7, maxWidth: "260px" }}>
              Sveriges mest kompletta plattform för att hitta och jämföra golfklubbsmedlemskap.
            </p>
            <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem" }}>
              <Link href="/klubbar" className="btn btn-primary btn-sm">
                Hitta klubb
              </Link>
              <Link href="/dashboard" className="btn btn-sm" style={{
                background: "rgba(247,243,234,0.08)",
                color: "var(--color-cream)",
                border: "1px solid rgba(247,243,234,0.18)",
              }}>
                För klubbar
              </Link>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
                marginBottom: "1rem",
              }}>
                {heading}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} style={{
                      fontSize: "0.875rem",
                      color: "rgba(247,243,234,0.65)",
                      transition: "color 0.15s",
                      textDecoration: "none",
                    }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-cream)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(247,243,234,0.65)")}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "1.5rem",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}>
          <p style={{ fontSize: "0.8rem", color: "rgba(247,243,234,0.4)", margin: 0 }}>
            © {new Date().getFullYear()} GreenLink AB. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Integritetspolicy", "Användarvillkor", "Cookies"].map((text) => (
              <Link key={text} href="#" style={{
                fontSize: "0.8rem",
                color: "rgba(247,243,234,0.4)",
                transition: "color 0.15s",
              }}>
                {text}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 540px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
