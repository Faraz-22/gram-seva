'use client';

/**
 * Offline Draft Storage utility using localStorage.
 * Automatically saves the citizen's form in real-time so that if their 2G/3G
 * connection drops or browser closes, they never lose their report.
 */

export interface ComplaintDraft {
  sector: string;
  subIssue: string;
  title: string;
  description: string;
  areaType: 'rural' | 'urban';
  districtId: string;
  blockOrUlbId: string;
  gpOrWardId: string;
  wardOrVillageId: string;
  latitude?: number;
  longitude?: number;
  locationAccuracy?: number;
  fullName: string;
  mobile: string;
  isAnonymous: boolean;
  urgency: 'normal' | 'urgent' | 'emergency';
  lastSavedAt: number;
}

const DRAFT_STORAGE_KEY = 'jan_awaaz_complaint_draft_v1';

export function saveDraft(draft: Partial<ComplaintDraft>): void {
  try {
    const existing = loadDraft() || {};
    const updated: ComplaintDraft = {
      ...existing,
      ...draft,
      lastSavedAt: Date.now(),
    } as ComplaintDraft;
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Unable to persist draft to localStorage', e);
  }
}

export function loadDraft(): ComplaintDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (e) {
    // ignore
  }
}

