const API_URL = import.meta.env.VITE_API_URL;

// Fetches JSON from the API and throws an Error with a readable message on failure.
// Pass an AbortSignal so components can cancel requests when they unmount or the filters change.
export async function getJson(path, { signal } = {}) {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not set. Check client/.env and restart the dev server.');
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('Could not reach the server. Is the API running?');
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) {
        message = Array.isArray(body.message) ? body.message.join(', ') : body.message;
      }
    } catch {
      // Response had no JSON body; keep the generic message.
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  return res.json();
}
