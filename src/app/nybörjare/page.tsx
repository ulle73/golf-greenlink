import Link from "next/link";

export default function BeginnerPage() {
  return (
    <div style={{ background: "var(--color-cream)", minHeight: "100vh", paddingBottom: "6rem" }}>
      
      {/* Hero */}
      <section style={{ 
        background: "var(--color-deep)", color: "var(--color-cream)", 
        padding: "5rem 0", position: "relative", overflow: "hidden" 
      }}>
        <div className="container" style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>Guide för nya golfare</p>
          <h1 style={{ color: "var(--color-cream)", marginBottom: "1.5rem" }}>Börja spela golf i Sverige</h1>
          <p style={{ fontSize: "1.1rem", color: "rgba(247,243,234,0.8)", lineHeight: 1.6, maxWidth: "600px", margin: "0 auto" }}>
            Golf är en fantastisk sport för alla åldrar. Här förklarar vi hur du kommer igång, vad Grönt Kort innebär och hur du väljer rätt medlemskap.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="container" style={{ maxWidth: "800px", marginTop: "4rem" }}>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
          
          <section id="green-card">
            <h2 style={{ marginBottom: "1.5rem" }}>Vad är Grönt Kort?</h2>
            <div className="card" style={{ padding: "2rem" }}>
              <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
                För att få spela på de flesta golfbanor i Sverige behöver du ett <strong>Grönt Kort</strong>. Det är golfens motsvarighet till ett körkort och visar att du känner till spelets regler, säkerhetstänk och kan spela i ett rimligt tempo.
              </p>
              <p style={{ marginBottom: "1.5rem", lineHeight: 1.7 }}>
                Att ta Grönt Kort innebär vanligtvis:
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "0", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <li>En nybörjarkurs (ofta under en helg eller några kvällar) med en utbildad instruktör (Pro).</li>
                <li>Teoristudier via Svenska Golfförbundets webbplats.</li>
                <li>Ett uppspel på banan där du visar dina praktiska kunskaper.</li>
              </ul>
            </div>
          </section>

          <section id="handicap">
            <h2 style={{ marginBottom: "1.5rem" }}>Hur fungerar Handikapp (HCP)?</h2>
            <div className="card" style={{ padding: "2rem" }}>
              <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
                Handikappsystemet är unikt för golfen och gör att spelare av helt olika skicklighetsnivåer kan tävla mot varandra på lika villkor.
              </p>
              <p style={{ marginBottom: "0", lineHeight: 1.7 }}>
                När du tagit ditt Gröna Kort börjar du vanligtvis på <strong>handikapp 54</strong>. Målet är sedan att spela rundor och sänka ditt handikapp allteftersom du blir bättre. Ett lägre handikapp betyder att du i snitt använder färre slag för att gå runt banan.
              </p>
            </div>
          </section>

          <section id="membership-types">
            <h2 style={{ marginBottom: "1.5rem" }}>Typer av medlemskap</h2>
            <div style={{ display: "grid", gap: "1.5rem" }}>
              <MembershipCard 
                title="Fullvärdigt Medlemskap"
                desc="Det traditionella medlemskapet. Du betalar en årlig avgift och får spela hur mycket du vill på hemmabanan utan extra kostnad (greenfee). Passar dig som spelar ofta (fler än 10-15 rundor per år) och vill vara en del av klubblivet."
              />
              <MembershipCard 
                title="Distansmedlemskap / Greenfeemedlemskap"
                desc="Ett billigare medlemskap som ger dig ett aktivt Golf-ID och en officiell hemmaklubb (vilket krävs för att spela i Sverige). Du betalar dock greenfee (gästavgift) varje gång du spelar. Passar dig som spelar sällan eller reser mycket."
              />
              <MembershipCard 
                title="Nybörjarkurs / Kom igång-paket"
                desc="Ett paket där själva utbildningen för Grönt Kort ingår, ofta tillsammans med lån av utrustning och spelrätt på banan under det första året. Det perfekta valet för din allra första säsong."
              />
              <MembershipCard 
                title="Pay & Play"
                desc="Betyder att banan är öppen för alla, även för dem som saknar Grönt Kort eller aktivt medlemskap. Du betalar bara för den runda du spelar. Ofta är dessa banor lite kortare (t.ex. 9 hål)."
              />
            </div>
          </section>

          <section>
            <div className="card" style={{ background: "var(--color-sage)", padding: "3rem 2rem", textAlign: "center", border: "none" }}>
              <h2 style={{ marginBottom: "1rem" }}>Redo att börja?</h2>
              <p style={{ color: "var(--color-deep)", fontSize: "1.1rem", marginBottom: "2rem", maxWidth: "500px", margin: "0 auto 2rem" }}>
                Vi har samlat klubbar över hela Sverige som erbjuder bra nybörjarkurser och välkomnar nya golfare.
              </p>
              <Link href="/klubbar?filter=beginner" className="btn btn-primary btn-lg">
                Hitta nybörjarvänliga klubbar
              </Link>
            </div>
          </section>

        </div>
      </div>

    </div>
  );
}

function MembershipCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--color-primary)" }}>{title}</h3>
      <p style={{ margin: 0, color: "var(--color-charcoal)", lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}
