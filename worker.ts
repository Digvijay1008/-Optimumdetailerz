interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
  ZOHO_CLIENT_ID: string;
  ZOHO_CLIENT_SECRET: string;
  ZOHO_REFRESH_TOKEN: string;
  ZOHO_ACCOUNTS_URL?: string;
  ZOHO_CRM_API_URL?: string;
}

interface LeadPayload {
  name?: string;
  mobile?: string;
  carModel?: string;
  carStatus?: string;
  serviceInterest?: string;
  contactPreference?: string;
  sourcePage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  gclid?: string;
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

async function getZohoAccessToken(env: Env): Promise<string> {
  const accountsUrl = env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.in';
  const params = new URLSearchParams({
    grant_type: 'refresh_token',
    client_id: env.ZOHO_CLIENT_ID,
    client_secret: env.ZOHO_CLIENT_SECRET,
    refresh_token: env.ZOHO_REFRESH_TOKEN,
  });

  const resp = await fetch(`${accountsUrl}/oauth/v2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  const data = (await resp.json()) as { access_token?: string; error?: string };
  if (!resp.ok || !data.access_token) {
    throw new Error(data.error || 'Failed to refresh Zoho access token');
  }
  return data.access_token;
}

async function handleLeadSubmission(request: Request, env: Env): Promise<Response> {
  if (!env.ZOHO_CLIENT_ID || !env.ZOHO_CLIENT_SECRET || !env.ZOHO_REFRESH_TOKEN) {
    return jsonResponse({ ok: false, error: 'Zoho credentials not configured' }, 500);
  }

  let payload: LeadPayload;
  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  const name = (payload.name || '').trim();
  const digits = (payload.mobile || '').replace(/\D/g, '').slice(-10);
  if (!name || digits.length !== 10) {
    return jsonResponse({ ok: false, error: 'Valid name and 10-digit mobile required' }, 400);
  }

  const isGoogleAds =
    Boolean(payload.gclid) ||
    (payload.utmSource || '').toLowerCase().includes('google');

  const descriptionLines = [
    payload.serviceInterest ? `Service Interest: ${payload.serviceInterest}` : null,
    payload.carModel ? `Vehicle: ${payload.carModel}` : null,
    payload.carStatus ? `Condition: ${payload.carStatus}` : null,
    payload.contactPreference ? `Preferred Contact: ${payload.contactPreference}` : null,
    payload.sourcePage ? `Source Page: ${payload.sourcePage}` : null,
    payload.utmSource ? `UTM Source: ${payload.utmSource}` : null,
    payload.utmMedium ? `UTM Medium: ${payload.utmMedium}` : null,
    payload.utmCampaign ? `UTM Campaign: ${payload.utmCampaign}` : null,
    payload.utmTerm ? `UTM Term: ${payload.utmTerm}` : null,
    payload.gclid ? `GCLID: ${payload.gclid}` : null,
  ].filter(Boolean);

  try {
    const accessToken = await getZohoAccessToken(env);
    const crmUrl = env.ZOHO_CRM_API_URL || 'https://www.zohoapis.in';

    const crmResp = await fetch(`${crmUrl}/crm/v8/Leads`, {
      method: 'POST',
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: [
          {
            Last_Name: name,
            Mobile: `+91${digits}`,
            Phone: `+91${digits}`,
            Lead_Source: isGoogleAds ? 'Google Ads' : 'Website',
            Description: descriptionLines.join('\n'),
          },
        ],
        trigger: ['workflow'],
      }),
    });

    const crmData = (await crmResp.json()) as {
      data?: Array<{ code?: string; status?: string; details?: { id?: string }; message?: string }>;
    };

    const first = crmData.data?.[0];
    if (!crmResp.ok || first?.status === 'error') {
      return jsonResponse(
        { ok: false, error: first?.message || 'Zoho CRM rejected lead' },
        502
      );
    }

    return jsonResponse({ ok: true, leadId: first?.details?.id || null });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err instanceof Error ? err.message : 'Unexpected server error' },
      500
    );
  }
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/lead' && request.method === 'POST') {
      return handleLeadSubmission(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
