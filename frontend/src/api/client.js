export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/+$/, "");

function formatApiError(status, data) {
  if (status === 422 && Array.isArray(data?.detail)) {
    const msgs = data.detail.map((d) => {
      const field = Array.isArray(d.loc) ? d.loc.slice(1).join(".") : "field";
      return `${field}: ${d.msg}`;
    });
    return msgs.join(" | ");
  }
  if (typeof data?.detail === "string") {
    return data.detail;
  }
  return `Request failed with status ${status}`;
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const err = new Error(formatApiError(res.status, data));
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export function cleanPlayPayload(raw) {
  const cleaned = {};
  for (const [key, value] of Object.entries(raw)) {
    if (key.endsWith("_missing")) continue; // auto-derived by backend
    if (value === "" || value === null || value === undefined) continue;
    if (key === "route_ran") {
      cleaned[key] = String(value);
    } else {
      const num = Number(value);
      if (!Number.isNaN(num)) cleaned[key] = num;
    }
  }
  return cleaned;
}

export function getHealth() {
  return request("/health");
}

export function getMetadata() {
  return request("/metadata");
}

export function predictSingle(rawFeatures) {
  return request("/predict", {
    method: "POST",
    body: JSON.stringify(cleanPlayPayload(rawFeatures)),
  });
}

export function predictBatch(rawItems) {
  const items = rawItems.map(cleanPlayPayload);
  return request("/predict/batch", {
    method: "POST",
    body: JSON.stringify({ items }),
  });
}

export async function getRouteInsights() {
  try {
    const data = await request("/insights/routes");
    return { ready: true, data };
  } catch (err) {
    if (err.status === 503) {
      return { ready: false, status: 503, detail: err.message };
    }
    throw err;
  }
}

export async function getAthleticInsights() {
  try {
    const data = await request("/insights/athletic-profile");
    return { ready: true, data };
  } catch (err) {
    if (err.status === 503) {
      return { ready: false, status: 503, detail: err.message };
    }
    throw err;
  }
}
