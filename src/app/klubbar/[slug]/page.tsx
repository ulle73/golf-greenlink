import { notFound } from "next/navigation";
import { getClubBySlug } from "@/lib/data";
import ClubHero from "@/components/clubs/ClubHero";
import KeyFacts from "@/components/clubs/KeyFacts";
import MembershipTable from "@/components/clubs/MembershipTable";
import Link from "next/link";

export default async function ClubProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const club = getClubBySlug(slug);

  if (!club) {
    notFound();
  }

  return (
    <div style={{ background: "var(--color-cream)", paddingBottom: "5rem" }}>
      <ClubHero club={club} />

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        <KeyFacts club={club} />
      </div>

      <div className="container" style={{ marginTop: "4rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "3rem" }} className="profile-layout">
          
          {/* Main content */}
          <div>
            {/* Description */}
            <section style={{ marginBottom: "4rem" }}>
              <h2 style={{ marginBottom: "1rem", fontSize: "1.5rem" }}>Om klubben</h2>
              <p style={{ color: "var(--color-charcoal)", lineHeight: 1.7, fontSize: "1.05rem" }}>
                {club.description || "Ingen beskrivning tillgänglig för denna klubb."}
              </p>
            </section>

            {/* Memberships */}
            <section style={{ marginBottom: "4rem" }}>
              <h2 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>Medlemskap</h2>
              <MembershipTable club={club} />
              
              {club.waitingListMention && (
                <div style={{ 
                  marginTop: "1.5rem", padding: "1rem", background: "rgba(200,169,106,0.1)", 
                  borderLeft: "4px solid var(--color-gold)", borderRadius: "0 var(--radius-md) var(--radius-md) 0"
                }}>
                  <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-deep)" }}>
                    <strong>Väntelista:</strong> {club.waitingListMention}
                  </p>
                </div>
              )}
            </section>

            {/* Course Info */}
            <section style={{ marginBottom: "4rem" }}>
              <h2 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>Banan</h2>
              <div className="card" style={{ padding: "1.5rem" }}>
                {club.courseInfo?.description && (
                  <p style={{ marginBottom: "1.5rem", color: "var(--color-charcoal)" }}>{club.courseInfo.description}</p>
                )}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1rem" }}>
                  <div>
                    <span style={{ fontSize: "0.8rem", color: "var(--color-muted)", display: "block" }}>Hål</span>
                    <strong style={{ fontSize: "1.1rem" }}>{club.courseInfo?.holes || club.holes || "—"}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.8rem", color: "var(--color-muted)", display: "block" }}>Par</span>
                    <strong style={{ fontSize: "1.1rem" }}>{club.courseInfo?.par || club.par || "—"}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.8rem", color: "var(--color-muted)", display: "block" }}>Arkitekt</span>
                    <strong style={{ fontSize: "1.1rem" }}>{club.courseInfo?.architect || "—"}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.8rem", color: "var(--color-muted)", display: "block" }}>Öppnade</span>
                    <strong style={{ fontSize: "1.1rem" }}>{club.courseInfo?.yearOpened || "—"}</strong>
                  </div>
                </div>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div>
            <div style={{ position: "sticky", top: "100px", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              
              {/* Action card */}
              <div className="card" style={{ padding: "1.5rem", background: "var(--color-deep)", color: "var(--color-cream)" }}>
                <h3 style={{ color: "var(--color-cream)", marginBottom: "0.5rem" }}>Intresserad?</h3>
                <p style={{ fontSize: "0.9rem", color: "rgba(247,243,234,0.7)", marginBottom: "1.5rem" }}>
                  Skicka en intresseanmälan för att få mer information om medlemskap och kötid.
                </p>
                <Link href={`/anmal-intresse/${club.slug}`} className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Anmäl intresse
                </Link>
              </div>

              {/* Facilities */}
              <div className="card" style={{ padding: "1.5rem" }}>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Anläggningen</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.9rem" }}>
                  <FacilityItem label="Driving Range" active={club.practiceFacilities?.drivingRange} />
                  <FacilityItem label="Övningsområde" active={club.practiceFacilities?.chippingArea} />
                  <FacilityItem label="Restaurang" active={club.hasRestaurant} />
                  <FacilityItem label="Padel/Spa/Hotell" active={club.hasSpa || club.hasHotel} />
                </ul>
              </div>

            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .profile-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function FacilityItem({ label, active }: { label: string; active?: boolean | null }) {
  return (
    <li style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: active ? "var(--color-charcoal)" : "var(--color-muted)" }}>
      {active ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
      )}
      <span style={{ textDecoration: active ? "none" : "line-through", opacity: active ? 1 : 0.6 }}>{label}</span>
    </li>
  );
}
