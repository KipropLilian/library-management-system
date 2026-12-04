const API_URL = import.meta.env.VITE_API_URL;

// Sends a request and returns parsed JSON. Throws an Error with a readable message on failure.
// Pass an AbortSignal so components can cancel requests when they unmount or the filters change.
export async function requestJson(path, { method = 'GET', body, signal } = {}) {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not set. Check client/.env and restart the dev server.');
  }

  const hasBody = body !== undefined;
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      signal,
      headers: hasBody ? { 'Content-Type': 'application/json' } : undefined,
      body: hasBody ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('Could not reach the server. Is the API running?');
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.message) {
        message = Array.isArray(data.message) ? data.message.join(', ') : data.message;
      }
    } catch {
      // No JSON body; keep the generic message.
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  return res.json();
}

export function getJson(path, options) {
  return requestJson(path, options);
}

export function postJson(path, body, options) {
  return requestJson(path, { ...options, method: 'POST', body });
}
