import Link from "next/link";
import ClubCard from "@/components/clubs/ClubCard";
import { getBeginnerClubs, getClubsAcceptingMembers } from "@/lib/data";

export default function AcceptingMembersSection() {
  const beginnerClubs = getBeginnerClubs(4);
  const acceptingClubs = getClubsAcceptingMembers(4);

  return (
    <>
      {/* Beginner clubs */}
      {beginnerClubs.length > 0 && (
        <section className="section" style={{ background: "var(--color-sage)", borderTop: "1px solid var(--color-border)" }}>
          <div className="container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Börja spela golf</p>
                <h2 style={{ margin: 0 }}>Nybörjarvänliga klubbar</h2>
              </div>
              <Link href="/klubbar?filter=beginner" className="btn btn-ghost btn-sm">Visa alla →</Link>
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.25rem",
            }}
              className="clubs-grid-4"
            >
              {beginnerClubs.map((club) => (
                <ClubCard key={club.id} club={club} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clubs accepting members */}
      {acceptingClubs.length > 0 && (
        <section className="section" style={{ background: "var(--color-cream)" }}>
          <div className="container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Välkommen direkt</p>
                <h2 style={{ margin: 0 }}>Klubbar som tar emot nya medlemmar</h2>
              </div>
              <Link href="/klubbar?filter=nowaiting" className="btn btn-ghost btn-sm">Visa alla →</Link>
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.25rem",
            }}
              className="clubs-grid-4"
            >
              {acceptingClubs.map((club) => (
                <ClubCard key={club.id} club={club} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 900px) {
          .clubs-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .clubs-grid-4 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
