"use client";

import { useState, useEffect } from "react";
import { getLeads } from "@/lib/compare-store";
import type { Lead } from "@/lib/types";

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activeTab, setActiveTab] = useState("leads");

  useEffect(() => {
    setLeads(getLeads());
  }, []);

  return (
    <div style={{ background: "var(--color-cream-dark)", minHeight: "100vh" }}>
      
      {/* Top bar */}
      <div style={{ background: "var(--color-deep)", color: "white", padding: "1rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--color-gold)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-deep)", fontWeight: 700 }}>
            E
          </div>
          <div>
            <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Exempel Golfklubb</div>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)" }}>Premium-partner</div>
          </div>
        </div>
        <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>
          Utloggad
        </div>
      </div>

      <div className="container" style={{ padding: "2rem 1.5rem", display: "grid", gridTemplateColumns: "200px 1fr", gap: "2rem" }}>
        
        {/* Sidebar */}
        <aside style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <button className={`btn ${activeTab === "overview" ? "btn-primary" : "btn-ghost"}`} style={{ justifyContent: "flex-start" }} onClick={() => setActiveTab("overview")}>
            Översikt
          </button>
          <button className={`btn ${activeTab === "leads" ? "btn-primary" : "btn-ghost"}`} style={{ justifyContent: "flex-start", position: "relative" }} onClick={() => setActiveTab("leads")}>
            Intresseanmälningar
            {leads.length > 0 && (
              <span style={{ position: "absolute", right: 10, background: "var(--color-gold)", color: "var(--color-deep)", borderRadius: "10px", padding: "0 6px", fontSize: "0.7rem", fontWeight: 700 }}>
                {leads.length}
              </span>
            )}
          </button>
          <button className={`btn ${activeTab === "profile" ? "btn-primary" : "btn-ghost"}`} style={{ justifyContent: "flex-start" }} onClick={() => setActiveTab("profile")}>
            Klubbprofil
          </button>
          <button className={`btn ${activeTab === "prices" ? "btn-primary" : "btn-ghost"}`} style={{ justifyContent: "flex-start" }} onClick={() => setActiveTab("prices")}>
            Medlemskap & Priser
          </button>
        </aside>

        {/* Main */}
        <main>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
            <h1 style={{ fontSize: "1.75rem", margin: 0 }}>
              {activeTab === "leads" && "Intresseanmälningar"}
              {activeTab === "overview" && "Översikt"}
              {activeTab === "profile" && "Klubbprofil"}
              {activeTab === "prices" && "Medlemskap & Priser"}
            </h1>
          </div>

          {activeTab === "leads" && (
            <div className="card">
              {leads.length === 0 ? (
                <div style={{ padding: "4rem", textAlign: "center" }}>
                  <p style={{ color: "var(--color-muted)" }}>Inga nya intresseanmälningar ännu.</p>
                  <p style={{ fontSize: "0.85rem", color: "var(--color-muted)", marginTop: "0.5rem" }}>
                    Anmälningar som görs via din klubbprofil på GreenLink kommer att dyka upp här.
                  </p>
                </div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--color-border)", background: "var(--color-cream)", textAlign: "left", color: "var(--color-muted)" }}>
                        <th style={{ padding: "1rem", fontWeight: 600 }}>Datum</th>
                        <th style={{ padding: "1rem", fontWeight: 600 }}>Namn</th>
                        <th style={{ padding: "1rem", fontWeight: 600 }}>Kontakt</th>
                        <th style={{ padding: "1rem", fontWeight: 600 }}>Golfnivå</th>
                        <th style={{ padding: "1rem", fontWeight: 600 }}>Intresserad av</th>
                        <th style={{ padding: "1rem", fontWeight: 600 }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead.id} style={{ borderBottom: "1px solid var(--color-cream-dark)" }}>
                          <td style={{ padding: "1rem", color: "var(--color-muted)" }}>
                            {new Date(lead.submittedAt).toLocaleDateString("sv-SE")}
                          </td>
                          <td style={{ padding: "1rem", fontWeight: 500, color: "var(--color-charcoal)" }}>
                            {lead.name}
                          </td>
                          <td style={{ padding: "1rem" }}>
                            <div>{lead.email}</div>
                            {lead.phone && <div style={{ color: "var(--color-muted)", fontSize: "0.8rem", marginTop: 2 }}>{lead.phone}</div>}
                          </td>
                          <td style={{ padding: "1rem", color: "var(--color-muted)" }}>
                            {lead.golfLevel}
                          </td>
                          <td style={{ padding: "1rem" }}>
                            <span className="badge badge-muted">{lead.interestedIn}</span>
                          </td>
                          <td style={{ padding: "1rem", textAlign: "right" }}>
                            <button className="btn btn-outline btn-sm">Markera läst</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab !== "leads" && (
            <div className="card" style={{ padding: "4rem", textAlign: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--color-cream-dark)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", color: "var(--color-muted)" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Detta är en demo</h2>
              <p style={{ color: "var(--color-muted)", maxWidth: "400px", margin: "0 auto" }}>
                I den fullständiga versionen kan klubben här redigera sin information, uppdatera priser och väntelista, och se statistik över profilvisningar.
              </p>
            </div>
          )}

        </main>

      </div>
    </div>
  );
}
