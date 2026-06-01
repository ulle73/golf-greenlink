import Link from "next/link";
import type { GreenLinkClub } from "@/lib/types";
import ClubCard from "@/components/clubs/ClubCard";
import { getFeaturedClubs } from "@/lib/data";

export default function FeaturedClubs() {
  const clubs = getFeaturedClubs(5);
  if (!clubs.length) return null;

  const [featured, ...rest] = clubs;

  return (
    <section className="section" style={{ background: "var(--color-cream-dark)" }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Utvalda klubbar</p>
            <h2 style={{ margin: 0 }}>Populära klubbar just nu</h2>
          </div>
          <Link href="/klubbar" className="btn btn-ghost btn-sm">
            Visa alla klubbar →
          </Link>
        </div>

        {/* Featured hero card */}
        {featured && (
          <div style={{ marginBottom: "1.5rem" }}>
            <FeaturedHeroCard club={featured} />
          </div>
        )}

        {/* Grid of smaller cards */}
        {rest.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1.25rem",
          }}
            className="featured-grid"
          >
            {rest.map((club) => (
              <ClubCard key={club.id} club={club} compact />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .featured-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .featured-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function FeaturedHeroCard({ club }: { club: GreenLinkClub }) {
  const img = club.heroImage ?? club.images?.[0]?.url;
  return (
    <Link href={`/klubbar/${club.slug}`} style={{ display: "block", textDecoration: "none" }}>
      <div style={{
        position: "relative",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        minHeight: "340px",
        background: "var(--color-deep)",
        boxShadow: "var(--shadow-card)",
        cursor: "pointer",
      }}>
        {img && (
          <img
            src={img}
            alt={club.name}
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "cover", opacity: 0.55,
            }}
          />
        )}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(9,43,35,0.85) 40%, rgba(9,43,35,0.2) 100%)",
        }} />

        <div style={{
          position: "relative", zIndex: 1,
          padding: "2.5rem",
          maxWidth: "520px",
        }}>
          {club.isPremium && (
            <span style={{
              display: "inline-block",
              background: "var(--color-gold)",
              color: "var(--color-deep)",
              fontSize: "0.7rem", fontWeight: 700,
              padding: "0.2rem 0.6rem",
              borderRadius: "var(--radius-sm)",
              letterSpacing: "0.05em",
              marginBottom: "0.875rem",
            }}>PREMIUM</span>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span style={{ fontSize: "0.8rem", color: "rgba(247,243,234,0.7)" }}>
              {[club.city, club.region].filter(Boolean).join(", ")}
            </span>
          </div>

          <h2 style={{ color: "var(--color-cream)", marginBottom: "0.75rem", fontSize: "1.75rem" }}>
            {club.name}
          </h2>

          {club.description && (
            <p style={{
              fontSize: "0.9rem",
              color: "rgba(247,243,234,0.75)",
              lineHeight: 1.6,
              marginBottom: "1.25rem",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}>
              {club.description}
            </p>
          )}

          <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "1.25rem" }}>
            {club.priceFrom != null ? (
              <span style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--color-gold)" }}>
                {club.priceFrom.toLocaleString("sv-SE")} kr/år
              </span>
            ) : (
              <span style={{ fontSize: "0.9rem", color: "rgba(247,243,234,0.5)" }}>Pris okänt</span>
            )}
          </div>

          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            {[
              club.holes ? `${club.holes} hål` : null,
              club.hasSpa ? "Spa" : null,
              club.hasRestaurant ? "Restaurang" : null,
            ].filter(Boolean).map((tag) => (
              <span key={tag} style={{
                fontSize: "0.75rem",
                color: "rgba(247,243,234,0.65)",
                padding: "0.2rem 0",
              }}>
                {tag}
              </span>
            )).reduce<React.ReactNode[]>((acc, el, i) => i === 0 ? [el] : [...acc, <span key={`sep-${i}`} style={{ color: "rgba(247,243,234,0.3)" }}>·</span>, el], [])}
          </div>

          <span className="btn btn-outline btn-sm" style={{
            color: "var(--color-cream)",
            borderColor: "rgba(247,243,234,0.4)",
            background: "rgba(247,243,234,0.08)",
          }}>
            Visa mer
          </span>
        </div>
      </div>
    </Link>
  );
}
