const TRACKING_STORAGE_KEY = 'od_lead_attribution_v1';

export interface AttributionParams {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  gclid?: string;
}

export interface LeadSubmission {
  name: string;
  mobile: string;
  carModel: string;
  carStatus: string;
  serviceInterest: string;
  contactPreference: string;
  sourcePage?: string;
}

export function captureTrackingParams(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const next: AttributionParams = {};
    const utmSource = params.get('utm_source');
    const utmMedium = params.get('utm_medium');
    const utmCampaign = params.get('utm_campaign');
    const utmTerm = params.get('utm_term');
    const gclid = params.get('gclid');

    if (utmSource) next.utmSource = utmSource;
    if (utmMedium) next.utmMedium = utmMedium;
    if (utmCampaign) next.utmCampaign = utmCampaign;
    if (utmTerm) next.utmTerm = utmTerm;
    if (gclid) next.gclid = gclid;

    if (Object.keys(next).length > 0) {
      const existing = getTrackingParams();
      sessionStorage.setItem(
        TRACKING_STORAGE_KEY,
        JSON.stringify({ ...existing, ...next })
      );
    }
  } catch {
    // Ignore storage access errors in private browsing
  }
}

export function getTrackingParams(): AttributionParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(TRACKING_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AttributionParams) : {};
  } catch {
    return {};
  }
}

export async function submitLeadToZoho(
  lead: LeadSubmission
): Promise<{ ok: boolean; leadId?: string | null; error?: string }> {
  const attribution = getTrackingParams();
  const sourcePage =
    lead.sourcePage ||
    (typeof window !== 'undefined' ? window.location.pathname : '/');

  try {
    const resp = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...lead,
        ...attribution,
        sourcePage,
      }),
      keepalive: true,
    });
    const data = (await resp.json()) as {
      ok?: boolean;
      leadId?: string | null;
      error?: string;
    };
    return {
      ok: Boolean(resp.ok && data.ok),
      leadId: data.leadId,
      error: data.error,
    };
  } catch {
    return { ok: false, error: 'Network error' };
  }
}
