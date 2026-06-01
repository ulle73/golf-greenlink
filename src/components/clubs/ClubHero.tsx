import Link from "next/link";
import type { GreenLinkClub } from "@/lib/types";

interface ClubHeroProps {
  club: GreenLinkClub;
}

export default function ClubHero({ club }: ClubHeroProps) {
  const heroImg = club.heroImage ?? club.images?.[0]?.url;

  return (
    <section style={{ 
      position: "relative", 
      background: "var(--color-deep)",
      paddingTop: "4rem",
      paddingBottom: "4rem",
      minHeight: "480px",
      display: "flex",
      alignItems: "center",
      overflow: "hidden"
    }}>
      {/* Background Image */}
      {heroImg && (
        <img 
          src={heroImg} 
          alt={club.name}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.45
          }}
        />
      )}
      
      {/* Gradient Overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(9,43,35,0.95) 0%, rgba(9,43,35,0.4) 60%, rgba(9,43,35,0.2) 100%)"
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px" }}>
          
          {/* Breadcrumbs */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "rgba(247,243,234,0.7)", marginBottom: "2rem" }}>
            <Link href="/" style={{ textDecoration: "none", transition: "color 0.15s" }} className="hover-white">Hem</Link>
            <span>/</span>
            <Link href="/klubbar" style={{ textDecoration: "none", transition: "color 0.15s" }} className="hover-white">Klubbar</Link>
            <span>/</span>
            {club.region && (
              <>
                <Link href={`/klubbar?region=${encodeURIComponent(club.region)}`} style={{ textDecoration: "none", transition: "color 0.15s" }} className="hover-white">
                  {club.region}
                </Link>
                <span>/</span>
              </>
            )}
            <span style={{ color: "var(--color-gold)" }}>{club.name}</span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
            {club.isPremium && <span className="badge badge-gold">Premium</span>}
            {club.waitingListStatus === "ingen" && <span className="badge badge-green">Tar emot medlemmar</span>}
          </div>

          <h1 style={{ color: "var(--color-cream)", marginBottom: "1rem", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            {club.name}
          </h1>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(247,243,234,0.85)", fontSize: "1.05rem", marginBottom: "2rem" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {[club.address, club.postalCode, club.city].filter(Boolean).join(", ")}
          </div>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href={`/anmal-intresse/${club.slug}`} className="btn btn-primary btn-lg">
              Anmäl intresse
            </Link>
            {club.website && (
              <a href={club.website} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg" style={{ color: "var(--color-cream)", borderColor: "rgba(247,243,234,0.4)" }}>
                Besök hemsida
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            )}
          </div>

        </div>
      </div>

      <style>{`
        .hover-white:hover { color: var(--color-white) !important; }
      `}</style>
    </section>
  );
}
