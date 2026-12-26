/**
 * Write one access event into somme-commons (the shared SommeAtlas
 * analytics table read by the independent observatory, ops.sommeatlas.com).
 *
 * The rice site only collects. It does not keep a local access_events copy.
 * - Uses only the publishable key: RLS on somme-commons access_events is
 *   anon insert-only with a project whitelist, so this key cannot read.
 * - Each row gets a site-generated uuid as source_id (commons id is an
 *   identity column and cannot take that uuid).
 * - Never throws: a write failure is logged and reported as false.
 *   The route then returns 502; the browser beacon ignores that.
 */

export interface MirrorRow {
  id: string;
  event: string;
  path: string | null;
  session_id: string | null;
  meta: Record<string, string | number | boolean | null>;
}

export interface MirrorEnv {
  SOMME_COMMONS_SUPABASE_URL?: string;
  SOMME_COMMONS_PUBLISHABLE_KEY?: string;
}

const MIRROR_TIMEOUT_MS = 3_000;

export async function mirrorToCommons(
  row: MirrorRow,
  env: MirrorEnv = process.env as MirrorEnv,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> {
  const url = env.SOMME_COMMONS_SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = env.SOMME_COMMONS_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return false;
  try {
    const res = await fetchImpl(`${url}/rest/v1/access_events`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        project: "komesomme",
        source_id: row.id,
        event: row.event,
        path: row.path,
        session_id: row.session_id,
        meta: row.meta,
      }),
      signal: AbortSignal.timeout(MIRROR_TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error("somme-commons mirror failed:", res.status);
      return false;
    }
    return true;
  } catch (cause) {
    console.error("somme-commons mirror unavailable:", cause);
    return false;
  }
}
