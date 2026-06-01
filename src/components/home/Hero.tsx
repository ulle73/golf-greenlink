"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const distances = ["Inom 10 km", "Inom 25 km", "Inom 50 km", "Inom 100 km", "Hela Sverige"];

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [distance, setDistance] = useState("Inom 25 km");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (distance) params.set("distance", distance);
    router.push(`/klubbar?${params.toString()}`);
  }

  return (
    <section style={{ position: "relative", overflow: "hidden" }}>
      {/* Hero image with overlay */}
      <div style={{
        position: "relative",
        minHeight: "560px",
        display: "flex",
        alignItems: "center",
        background: "var(--color-deep)",
      }}>
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&q=85"
          alt="Grön golfbana i Sverige"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 40%",
            opacity: 0.55,
          }}
        />
        {/* Gradient overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(9,43,35,0.45) 0%, rgba(9,43,35,0.7) 100%)",
        }} />

        {/* Content */}
        <div className="container" style={{ position: "relative", zIndex: 1, padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: "680px" }}>
            {/* Eyebrow */}
            <p style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "1rem",
            }}>
              Sveriges golfklubbs­plattform
            </p>

            {/* Headline */}
            <h1 style={{
              color: "var(--color-cream)",
              marginBottom: "1rem",
              lineHeight: 1.15,
            }}>
              Hitta rätt golfklubb.{" "}
              <span style={{ color: "var(--color-gold)" }}>Medlemskap som passar dig.</span>
            </h1>

            {/* Subtext */}
            <p style={{
              fontSize: "1.05rem",
              color: "rgba(247,243,234,0.82)",
              maxWidth: "520px",
              marginBottom: "2.5rem",
              lineHeight: 1.6,
            }}>
              Jämför golfklubbar, medlemskap, priser och väntetider över hela Sverige – och hitta klubben som passar just dig och din golf.
            </p>

            {/* Search form */}
            <form
              onSubmit={handleSearch}
              style={{
                display: "flex",
                gap: "0",
                background: "rgba(247,243,234,0.97)",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(9,43,35,0.3)",
                maxWidth: "580px",
              }}
            >
              {/* Search icon + input */}
              <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 1rem", borderRight: "1px solid var(--color-border)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="2" style={{ flexShrink: 0 }}>
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  id="hero-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ange ort, kommun eller klubb"
                  style={{
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    fontSize: "0.9rem",
                    padding: "0.875rem 0.75rem",
                    flex: 1,
                    color: "var(--color-charcoal)",
                    fontFamily: "var(--font-sans)",
                    minWidth: 0,
                  }}
                />
              </div>

              {/* Distance select */}
              <select
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                aria-label="Välj avstånd"
                style={{
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: "0.875rem",
                  padding: "0.875rem 2rem 0.875rem 1rem",
                  color: "var(--color-charcoal)",
                  fontFamily: "var(--font-sans)",
                  cursor: "pointer",
                  appearance: "none",
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%236B7B74' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 0.5rem center",
                  flexShrink: 0,
                }}
              >
                {distances.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>

              {/* Submit */}
              <button type="submit" className="btn btn-primary" style={{
                borderRadius: 0,
                borderTopRightRadius: "var(--radius-lg)",
                borderBottomRightRadius: "var(--radius-lg)",
                padding: "0 1.5rem",
                fontSize: "0.9rem",
                fontWeight: 600,
                flexShrink: 0,
              }}>
                Sök klubbar
              </button>
            </form>

            {/* Quick filters */}
            <div style={{ display: "flex", gap: "0.625rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
              {["Nybörjarvänlig", "Utan väntelista", "Familjemedlemskap", "Stockholm"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => router.push(`/klubbar?q=${encodeURIComponent(tag)}`)}
                  style={{
                    background: "rgba(247,243,234,0.12)",
                    border: "1px solid rgba(247,243,234,0.25)",
                    color: "rgba(247,243,234,0.85)",
                    borderRadius: "var(--radius-sm)",
                    padding: "0.35rem 0.75rem",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                    transition: "background 0.15s",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
