// ─────────────────────────────────────────────────────────────────────────────
// GreenLink — Compare store (client-side, localStorage-backed)
// Max 4 clubs can be compared at a time.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

const STORAGE_KEY = "greenlink_compare";
const MAX_COMPARE = 4;

export function getCompareIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToCompare(id: string): boolean {
  const ids = getCompareIds();
  if (ids.includes(id)) return true;
  if (ids.length >= MAX_COMPARE) return false;
  const next = [...ids, id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent("greenlink:compare-updated", { detail: next }));
  return true;
}

export function removeFromCompare(id: string): void {
  const ids = getCompareIds().filter((i) => i !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent("greenlink:compare-updated", { detail: ids }));
}

export function isInCompare(id: string): boolean {
  return getCompareIds().includes(id);
}

export function clearCompare(): void {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("greenlink:compare-updated", { detail: [] }));
}

export function toggleCompare(id: string): { added: boolean; full: boolean } {
  if (isInCompare(id)) {
    removeFromCompare(id);
    return { added: false, full: false };
  }
  const added = addToCompare(id);
  return { added, full: !added };
}

// ─── Lead store ──────────────────────────────────────────────────────────────

const LEADS_KEY = "greenlink_leads";

export function getLeads(): import("./types").Lead[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLead(lead: import("./types").Lead): void {
  const leads = getLeads();
  leads.unshift(lead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
}
