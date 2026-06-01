"use client";

import { useState } from "react";
import type { GreenLinkClub, GolfLevel, InterestedIn } from "@/lib/types";
import { saveLead } from "@/lib/compare-store";

interface InterestFormProps {
  club: GreenLinkClub;
}

export default function InterestForm({ club }: InterestFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cityOrPostal: "",
    golfLevel: "" as GolfLevel | "",
    interestedIn: "" as InterestedIn | "",
    message: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      saveLead({
        id: Math.random().toString(36).substring(2, 9),
        clubId: club.id,
        clubSlug: club.slug,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        cityOrPostal: formData.cityOrPostal,
        golfLevel: formData.golfLevel as GolfLevel,
        interestedIn: formData.interestedIn as InterestedIn,
        message: formData.message,
        consent: formData.consent,
        submittedAt: new Date().toISOString(),
      });
      
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="card" style={{ padding: "3rem 2rem", textAlign: "center" }}>
        <div style={{ 
          width: "4rem", height: "4rem", borderRadius: "50%", background: "var(--color-green-light)", 
          display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "var(--color-primary)"
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2 style={{ marginBottom: "1rem" }}>Tack för din anmälan!</h2>
        <p style={{ color: "var(--color-charcoal)", fontSize: "1.05rem", marginBottom: "2rem", maxWidth: "400px", margin: "0 auto 2rem" }}>
          Vi har tagit emot din intresseanmälan till {club.name}. Klubben kommer att kontakta dig inom kort med mer information.
        </p>
        <button className="btn btn-outline" onClick={() => window.location.href = `/klubbar/${club.slug}`}>
          Tillbaka till klubbprofilen
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: "2.5rem" }}>
      <h2 style={{ marginBottom: "0.5rem" }}>Anmäl intresse</h2>
      <p style={{ color: "var(--color-muted)", marginBottom: "2rem" }}>
        Fyll i formuläret nedan för att visa intresse för medlemskap hos {club.name}. Detta är ej bindande.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          <div>
            <label htmlFor="name">För- och efternamn *</label>
            <input 
              id="name" required className="input" type="text" 
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label htmlFor="email">E-postadress *</label>
            <input 
              id="email" required className="input" type="email" 
              value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          <div>
            <label htmlFor="phone">Telefonnummer</label>
            <input 
              id="phone" className="input" type="tel" 
              value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div>
            <label htmlFor="city">Ort eller postnummer</label>
            <input 
              id="city" className="input" type="text" 
              value={formData.cityOrPostal} onChange={(e) => setFormData({...formData, cityOrPostal: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label htmlFor="golfLevel">Nuvarande golfnivå *</label>
          <select 
            id="golfLevel" required className="input select"
            value={formData.golfLevel} onChange={(e) => setFormData({...formData, golfLevel: e.target.value as GolfLevel})}
          >
            <option value="" disabled>Välj din nivå...</option>
            <option value="nybörjare">Nybörjare (Har aldrig spelat)</option>
            <option value="harGreenCard">Har Grönt Kort men inget aktivt handikapp</option>
            <option value="harHandikapp">Har aktivt handikapp</option>
            <option value="återvändande">Återvändande golfare</option>
          </select>
        </div>

        <div>
          <label htmlFor="interestedIn">Vad är du intresserad av? *</label>
          <select 
            id="interestedIn" required className="input select"
            value={formData.interestedIn} onChange={(e) => setFormData({...formData, interestedIn: e.target.value as InterestedIn})}
          >
            <option value="" disabled>Välj typ av medlemskap...</option>
            <option value="fullMedlemskap">Fullvärdigt medlemskap</option>
            <option value="distansMedlemskap">Distansmedlemskap</option>
            <option value="familjeMedlemskap">Familjemedlemskap</option>
            <option value="juniorMedlemskap">Juniormedlemskap</option>
            <option value="nybörjarkurs">Nybörjarkurs</option>
            <option value="vetEj">Vet inte än, vill gärna ha rådgivning</option>
          </select>
        </div>

        <div>
          <label htmlFor="message">Meddelande (valfritt)</label>
          <textarea 
            id="message" className="input" rows={4} style={{ resize: "vertical" }}
            placeholder="Har du specifika frågor eller önskemål?"
            value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
          />
        </div>

        <div style={{ marginTop: "0.5rem" }}>
          <label className="checkbox-row" style={{ alignItems: "flex-start" }}>
            <input 
              type="checkbox" required style={{ marginTop: "0.2rem" }}
              checked={formData.consent} onChange={(e) => setFormData({...formData, consent: e.target.checked})}
            />
            <span style={{ fontSize: "0.85rem", color: "var(--color-muted)", lineHeight: 1.5, fontWeight: 400 }}>
              Jag godkänner att GreenLink delar mina kontaktuppgifter med {club.name} så att de kan kontakta mig angående medlemskap. Uppgifterna lagras säkert enligt vår integritetspolicy.
            </span>
          </label>
        </div>

        <div style={{ marginTop: "1rem" }}>
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }} disabled={loading}>
            {loading ? "Skickar anmälan..." : "Skicka intresseanmälan"}
          </button>
        </div>

      </form>
    </div>
  );
}
