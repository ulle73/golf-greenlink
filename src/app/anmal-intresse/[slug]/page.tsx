import { notFound } from "next/navigation";
import { getClubBySlug } from "@/lib/data";
import InterestForm from "@/components/forms/InterestForm";
import Link from "next/link";

export default async function InterestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const club = getClubBySlug(slug);

  if (!club) {
    notFound();
  }

  return (
    <div style={{ background: "var(--color-cream)", minHeight: "calc(100vh - 100px)", padding: "4rem 0 6rem" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        
        <div style={{ marginBottom: "2rem" }}>
          <Link href={`/klubbar/${club.slug}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", fontSize: "0.9rem", color: "var(--color-muted)", textDecoration: "none" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Tillbaka till {club.name}
          </Link>
        </div>

        <InterestForm club={club} />
        
      </div>
    </div>
  );
}
