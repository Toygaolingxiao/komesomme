import { mirrorToCommons, type MirrorRow } from "./commonsMirror";

/**
 * Rice-site collection writes only to somme-commons.
 * The independent observatory reads that table; the site no longer
 * keeps a local access_events copy.
 */
export async function persistAccessEvent(
  row: MirrorRow,
  writeCommons: (row: MirrorRow) => Promise<boolean> = mirrorToCommons
): Promise<{ ok: boolean }> {
  const ok = await writeCommons(row);
  return { ok };
}
