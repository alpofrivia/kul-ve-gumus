const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  "Cache-Control": "no-store",
};

const MAX_BODY_BYTES = 524288; // 512 KB
const CODE_PATTERN = /^[A-Z0-9-]{8,40}$/;

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

async function codeToKvKey(code) {
  const bytes = new TextEncoder().encode("kulvegumus-sync-v1:" + code);
  const hashBuffer = await crypto.subtle.digest("SHA-256", bytes);
  const hashArray = new Uint8Array(hashBuffer);
  let hex = "";
  for (let i = 0; i < hashArray.length; i++) {
    hex += hashArray[i].toString(16).padStart(2, "0");
  }
  return "save:" + hex;
}

async function readBoundedText(request, maxBytes) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      return { tooLarge: true, text: "" };
    }
  }

  if (!request.body) {
    return { tooLarge: false, text: "" };
  }

  const reader = request.body.getReader();
  const chunks = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return { tooLarge: true, text: "" };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return {
    tooLarge: false,
    text: new TextDecoder("utf-8").decode(merged),
  };
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const method = request.method.toUpperCase();

      if (method === "OPTIONS") {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      if (method === "GET" && url.pathname === "/health") {
        return jsonResponse({
          ok: true,
          service: "kul-ve-gumus-sync",
          version: 1,
        });
      }

      if (url.pathname.startsWith("/sync/")) {
        const rawCode = decodeURIComponent(url.pathname.slice("/sync/".length)).trim().toUpperCase();
        if (!CODE_PATTERN.test(rawCode)) {
          return jsonResponse({ ok: false, error: "invalid_code" }, 400);
        }

        const kvKey = await codeToKvKey(rawCode);

        if (method === "GET") {
          const existingRaw = await env.SAVES_KV.get(kvKey, "text");
          if (!existingRaw) {
            return jsonResponse({ ok: false, notFound: true }, 404);
          }
          return new Response(existingRaw, {
            status: 200,
            headers: {
              ...CORS_HEADERS,
              "Content-Type": "application/json; charset=utf-8",
            },
          });
        }

        if (method === "PUT") {
          const bodyRes = await readBoundedText(request, MAX_BODY_BYTES);
          if (bodyRes.tooLarge) {
            return jsonResponse({ ok: false, error: "payload_too_large" }, 413);
          }

          let payload;
          try {
            payload = JSON.parse(bodyRes.text);
          } catch {
            return jsonResponse({ ok: false, error: "invalid_json" }, 400);
          }

          if (
            !payload ||
            typeof payload !== "object" ||
            payload.schemaVersion !== 1 ||
            typeof payload.deviceId !== "string" ||
            !payload.deviceId.trim() ||
            !payload.bundle ||
            typeof payload.bundle !== "object"
          ) {
            return jsonResponse({ ok: false, error: "invalid_payload" }, 400);
          }

          const existingRaw = await env.SAVES_KV.get(kvKey, "text");
          let existing = null;
          if (existingRaw) {
            try {
              existing = JSON.parse(existingRaw);
            } catch {
              existing = null;
            }
          }

          const baseUpdatedAt = typeof payload.baseUpdatedAt === "number" ? payload.baseUpdatedAt : 0;
          if (
            existing &&
            !payload.force &&
            existing.deviceId !== payload.deviceId &&
            typeof existing.updatedAt === "number" &&
            existing.updatedAt > baseUpdatedAt
          ) {
            return jsonResponse({ ok: false, conflict: true, remote: existing }, 409);
          }

          const record = {
            schemaVersion: 1,
            updatedAt: Date.now(),
            deviceId: payload.deviceId.slice(0, 64),
            deviceLabel: String(payload.deviceLabel || "").slice(0, 40),
            summary: payload.summary && typeof payload.summary === "object" ? payload.summary : null,
            bundle: payload.bundle,
          };

          await env.SAVES_KV.put(kvKey, JSON.stringify(record));
          return jsonResponse({ ok: true, updatedAt: record.updatedAt });
        }

        if (method === "DELETE") {
          await env.SAVES_KV.delete(kvKey);
          return jsonResponse({ ok: true });
        }

        return jsonResponse({ ok: false, error: "method_not_allowed" }, 405);
      }

      return jsonResponse({ ok: false, error: "not_found" }, 404);
    } catch (err) {
      console.error(JSON.stringify({ event: "worker_error", message: String(err) }));
      return jsonResponse({ ok: false, error: "internal_error" }, 500);
    }
  },
};
