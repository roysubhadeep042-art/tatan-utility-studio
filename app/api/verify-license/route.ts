import { NextRequest, NextResponse } from "next/server";

const DEFAULT_DODO_PRODUCT_ID = "pdt_0Nti6vWp2zDUqvhTeQMl0";

interface DodoActivateResponse {
  id?: string;
  license_key_id?: string;
  created_at?: string;
  product?: {
    product_id?: string;
    name?: string;
  };
  product_id?: string;
  message?: string;
  error?: string;
  detail?: string;
}

interface DodoLicenseKeyRecord {
  id?: string;
  product_id?: string;
  status?: string;
  expires_at?: string | null;
  activations_limit?: number | null;
  instances_count?: number;
}

interface DodoValidateResponse {
  valid?: boolean;
  message?: string;
}

function resolveDodoBaseUrl(apiKey: string): string {
  const configured = process.env.DODO_PAYMENTS_BASE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (/^(dodo_)?test_/i.test(apiKey) || process.env.DODO_PAYMENTS_ENV === "test") {
    return "https://test.dodopayments.com";
  }
  return "https://live.dodopayments.com";
}

function mapDodoActivationError(status: number, body: DodoActivateResponse): string {
  if (status === 404) {
    return "Invalid license key. Please double-check the key from your Dodo Payments receipt.";
  }
  if (status === 403) {
    return "This license key has expired, been disabled, or is suspended.";
  }
  if (status === 422) {
    return "Activation limit reached for this license key. Deactivate an existing device or use another key.";
  }
  if (status === 401) {
    return "Server authentication with Dodo Payments failed. Verify DODO_PAYMENTS_API_KEY.";
  }
  return (
    body.message ||
    body.error ||
    body.detail ||
    `License activation failed with status ${status}.`
  );
}

export async function POST(request: NextRequest) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const rawKey =
    typeof payload.licenseKey === "string"
      ? payload.licenseKey
      : typeof payload.license_key === "string"
        ? payload.license_key
        : "";
  const licenseKey = rawKey.trim();

  if (!licenseKey) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid license key." },
      { status: 400 },
    );
  }

  const apiKey = process.env.DODO_PAYMENTS_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "License verification is not configured on this server (missing DODO_PAYMENTS_API_KEY).",
      },
      { status: 503 },
    );
  }

  const expectedProductId =
    process.env.DODO_PRODUCT_ID?.trim() || DEFAULT_DODO_PRODUCT_ID;
  const baseUrl = resolveDodoBaseUrl(apiKey);
  const instanceName =
    typeof payload.instanceName === "string" && payload.instanceName.trim()
      ? payload.instanceName.trim().slice(0, 100)
      : "Tatan Utility Studio Browser";

  try {
    // 1. Activate the license key on Dodo Payments
    const activateRes = await fetch(`${baseUrl}/licenses/activate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        license_key: licenseKey,
        name: instanceName,
      }),
      cache: "no-store",
    });

    const activateBody = (await activateRes.json().catch(() => ({}))) as DodoActivateResponse;

    if (!activateRes.ok) {
      const statusCode = activateRes.status === 401 ? 502 : activateRes.status;
      return NextResponse.json(
        { ok: false, error: mapDodoActivationError(activateRes.status, activateBody) },
        { status: statusCode },
      );
    }

    let resolvedProductId = activateBody.product?.product_id ?? activateBody.product_id;

    // 2. Inspect merchant license record using DODO_PAYMENTS_API_KEY when license_key_id is available
    if (activateBody.license_key_id) {
      const keyRes = await fetch(
        `${baseUrl}/license_keys/${encodeURIComponent(activateBody.license_key_id)}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
          cache: "no-store",
        },
      );

      if (keyRes.ok) {
        const keyRecord = (await keyRes.json().catch(() => ({}))) as DodoLicenseKeyRecord;
        resolvedProductId = keyRecord.product_id ?? resolvedProductId;

        if (keyRecord.status && keyRecord.status.toLowerCase() !== "active") {
          return NextResponse.json(
            {
              ok: false,
              error: `License key is not active (status: ${keyRecord.status}).`,
            },
            { status: 403 },
          );
        }

        if (keyRecord.expires_at) {
          const expiresMs = Date.parse(keyRecord.expires_at);
          if (!Number.isNaN(expiresMs) && expiresMs <= Date.now()) {
            return NextResponse.json(
              { ok: false, error: "This license key has expired." },
              { status: 403 },
            );
          }
        }
      }
    }

    // 3. Verify that the license key belongs to Tatan Pro product_id
    if (!resolvedProductId || resolvedProductId !== expectedProductId) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "This license key does not belong to Tatan Utility Studio Pro.",
        },
        { status: 403 },
      );
    }

    // 4. Confirm active instance validity via Dodo /licenses/validate
    if (activateBody.id) {
      const validateRes = await fetch(`${baseUrl}/licenses/validate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          license_key: licenseKey,
          license_key_instance_id: activateBody.id,
        }),
        cache: "no-store",
      });

      if (validateRes.ok) {
        const validateBody = (await validateRes.json().catch(() => ({}))) as DodoValidateResponse;
        if (validateBody.valid === false) {
          return NextResponse.json(
            {
              ok: false,
              error:
                validateBody.message ||
                "License key validation failed (expired or inactive).",
            },
            { status: 403 },
          );
        }
      }
    }

    return NextResponse.json(
      {
        ok: true,
        activatedAt: activateBody.created_at ?? new Date().toISOString(),
        instanceId: activateBody.id ?? null,
        productId: resolvedProductId,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Could not reach Dodo Payments license server. Please retry shortly.",
      },
      { status: 502 },
    );
  }
}
