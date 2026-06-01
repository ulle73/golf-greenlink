"use client";

import Link from "next/link";
import type { GreenLinkClub } from "@/lib/types";

interface ClubCardProps {
  club: GreenLinkClub;
  compact?: boolean;
}

function WaitingBadge({ status }: { status: GreenLinkClub["waitingListStatus"] }) {
  if (!status || status === "unknown") return null;
  const map = {
    ingen: { label: "Ingen väntelista", className: "badge badge-green" },
    kort: { label: "Kort väntelista", className: "badge badge-green" },
    medel: { label: "Medel väntelista", className: "badge badge-gold" },
    lång: { label: "Lång väntelista", className: "badge badge-red" },
  } as const;
  const item = map[status];
  if (!item) return null;
  return <span className={item.className}>{item.label}</span>;
}

function BeginnerBadge({ value }: { value: boolean | null | undefined }) {
  if (value !== true) return null;
  return <span className="badge badge-green">Nybörjarvänlig</span>;
}

export default function ClubCard({ club, compact = false }: ClubCardProps) {
  const heroImg = club.heroImage ?? club.images?.[0]?.url;
  const price = club.priceFrom;

  return (
    <article className="card card-hover" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Image */}
      <Link href={`/klubbar/${club.slug}`} style={{ display: "block", flexShrink: 0 }}>
        <div style={{
          position: "relative",
          height: compact ? "160px" : "200px",
          background: "var(--color-sage)",
          overflow: "hidden",
        }}>
          {heroImg ? (
            <img
              src={heroImg}
              alt={club.name}
              loading="lazy"
              style={{
                width: "100%", height: "100%",
                objectFit: "cover",
                transition: "transform 0.4s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          ) : (
            <div style={{
              width: "100%", height: "100%",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--color-muted)",
              fontSize: "0.85rem",
              flexDirection: "column",
              gap: "0.5rem",
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={0.4}>
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>
              </svg>
              <span style={{ opacity: 0.5 }}>Ingen bild</span>
            </div>
          )}

          {/* Premium badge */}
          {club.isPremium && (
            <div style={{
              position: "absolute", top: "0.625rem", left: "0.625rem",
              background: "var(--color-gold)",
              color: "var(--color-deep)",
              fontSize: "0.7rem",
              fontWeight: 700,
              padding: "0.2rem 0.5rem",
              borderRadius: "var(--radius-sm)",
              letterSpacing: "0.05em",
            }}>
              PREMIUM
            </div>
          )}

          {/* Unverified indicator */}
          {!club.verifiedByClub && (
            <div style={{
              position: "absolute", bottom: "0.5rem", right: "0.5rem",
              background: "rgba(0,0,0,0.45)",
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.65rem",
              padding: "0.15rem 0.4rem",
              borderRadius: "2px",
              backdropFilter: "blur(4px)",
            }}>
              Overifierad data
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div style={{ padding: "1.125rem 1.25rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
        {/* Name + location */}
        <div>
          <Link href={`/klubbar/${club.slug}`} style={{ textDecoration: "none" }}>
            <h3 style={{
              fontSize: "1rem",
              fontWeight: 600,
              color: "var(--color-deep)",
              marginBottom: "0.25rem",
              lineHeight: 1.3,
            }}>
              {club.name}
            </h3>
          </Link>
          <p style={{ fontSize: "0.8rem", color: "var(--color-muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {[club.city, club.region].filter(Boolean).join(", ") || "Okänd ort"}
          </p>
        </div>

        {/* Key stats */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0.375rem 1rem",
          fontSize: "0.8rem",
          color: "var(--color-muted)",
          padding: "0.625rem 0",
          borderTop: "1px solid var(--color-cream-dark)",
          borderBottom: "1px solid var(--color-cream-dark)",
        }}>
          <div>
            <span style={{ fontWeight: 600, color: "var(--color-charcoal)" }}>
              {price != null ? `${price.toLocaleString("sv-SE")} kr/år` : "Pris okänt"}
            </span>
          </div>
          <div>
            {club.holes ? `${club.holes} hål` : "Hål okänt"}
          </div>
          {club.hasRestaurant && <div>Restaurang</div>}
          {club.hasSpa && <div>Spa</div>}
        </div>

        {/* Badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
          <WaitingBadge status={club.waitingListStatus} />
          <BeginnerBadge value={club.hasBeginnerCourses} />
          {club.hasFamilyMembership === true && (
            <span className="badge badge-muted">Familjemedlemskap</span>
          )}
        </div>

        {/* CTA */}
        <div style={{ marginTop: "auto", paddingTop: "0.75rem", display: "flex", gap: "0.5rem" }}>
          <Link href={`/klubbar/${club.slug}`} className="btn btn-outline btn-sm" style={{ flex: 1, justifyContent: "center" }}>
            Visa klubb
          </Link>
        </div>
      </div>
    </article>
  );
}
