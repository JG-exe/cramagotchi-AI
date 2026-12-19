export interface HttpResult {
  status: number;
  body: string;
}

/**
 * One request to the server. Never throws: an unreachable server resolves
 * to null, so every caller has a single failure path.
 */
export async function sendRequest(url: string, init: RequestInit): Promise<HttpResult | null> {
  try {
    const response = await fetch(url, init);
    return { status: response.status, body: await response.text() };
  } catch {
    return null;
  }
}
