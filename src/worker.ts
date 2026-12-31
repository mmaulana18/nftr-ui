interface Fetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  POLAR_ORGANIZATION_ID?: string;
}

interface PolarLicenseValidateResponse {
  status?: string;
  expires_at?: string | null;
}

const DEFAULT_POLAR_ORG_ID = '34b4df9c-6037-4c01-af38-1fcdcb5b051d';
const POLAR_VALIDATE_URL = 'https://api.polar.sh/v1/customer-portal/license-keys/validate';
const PRICING_URL = 'https://nftr-ui.emwaiem18.workers.dev/pricing';

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type'
};

function jsonError(status: number, error: string, message: string): Response {
  return new Response(
    JSON.stringify({
      error,
      message,
      pricing_url: PRICING_URL
    }),
    {
      status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'private, no-store',
        ...CORS_HEADERS
      }
    }
  );
}

function extractLicenseKey(request: Request, url: URL): string | null {
  const auth = request.headers.get('Authorization');
  if (auth) {
    const match = auth.match(/^Bearer\s+(.+)$/i);
    if (match?.[1]?.trim()) {
      return match[1].trim();
    }
  }
  const queryKey = url.searchParams.get('key');
  if (queryKey?.trim()) {
    return queryKey.trim();
  }
  return null;
}

async function validatePolarLicense(key: string, organizationId: string): Promise<boolean> {
  try {
    const res = await fetch(POLAR_VALIDATE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        key,
        organization_id: organizationId
      })
    });

    if (!res.ok) {
      return false;
    }

    const data = (await res.json()) as PolarLicenseValidateResponse;
    if (data.status !== 'granted') {
      return false;
    }

    if (data.expires_at && Date.parse(data.expires_at) <= Date.now()) {
      return false;
    }

    return true;
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'polar_license_validation_error',
        error: err instanceof Error ? err.message : String(err)
      })
    );
    return false;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Handle CORS preflight cleanly for Pro registry requests
    if (request.method === 'OPTIONS' && url.pathname.startsWith('/r/pro/')) {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // Keep /r/pro/index.json public so catalogs and AI agents can discover Pro component names
    if (!url.pathname.startsWith('/r/pro/') || url.pathname === '/r/pro/index.json') {
      return env.ASSETS.fetch(request);
    }

    const licenseKey = extractLicenseKey(request, url);
    if (!licenseKey) {
      console.log(
        JSON.stringify({
          event: 'pro_registry_denied',
          reason: 'missing_key',
          path: url.pathname
        })
      );
      return jsonError(
        401,
        'license_required',
        'A valid NFTR Pro License Key is required. Pass "Authorization: Bearer <NFTR_PRO_LICENSE_KEY>" in components.json or purchase tester access at /pricing.'
      );
    }

    const orgId = env.POLAR_ORGANIZATION_ID || DEFAULT_POLAR_ORG_ID;
    const isValid = await validatePolarLicense(licenseKey, orgId);

    if (!isValid) {
      console.log(
        JSON.stringify({
          event: 'pro_registry_denied',
          reason: 'invalid_key',
          path: url.pathname
        })
      );
      return jsonError(
        403,
        'invalid_license',
        'Your NFTR Pro License Key is invalid, disabled, or revoked. Verify your key in the Polar customer portal.'
      );
    }

    console.log(
      JSON.stringify({
        event: 'pro_registry_granted',
        path: url.pathname
      })
    );

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    headers.set('Cache-Control', 'private, no-store');
    headers.set('Access-Control-Allow-Origin', '*');

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers
    });
  }
};
