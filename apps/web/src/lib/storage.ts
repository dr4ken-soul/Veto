/** Optional Supabase Storage upload for exported redlines. */

export function storageConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.STORAGE_BUCKET);
}

export async function uploadExport(fileName: string, content: string, mime: string): Promise<string> {
  if (!storageConfigured()) {
    throw new Error('Storage is not configured. Add SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and STORAGE_BUCKET.');
  }
  const base = (process.env.SUPABASE_URL as string).replace(/\/$/, '');
  const bucket = process.env.STORAGE_BUCKET as string;
  const object = fileName.replace(/[^A-Za-z0-9._-]/g, '-');
  const response = await fetch(`${base}/storage/v1/object/${bucket}/${object}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY as string,
      'Content-Type': mime,
      'x-upsert': 'true',
    },
    body: content,
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Storage upload failed (${response.status}). ${detail.slice(0, 160)}`);
  }
  return object;
}


export async function deleteExport(object: string): Promise<void> {
  if (!storageConfigured()) return;
  const base = (process.env.SUPABASE_URL as string).replace(/\/$/, '');
  const bucket = process.env.STORAGE_BUCKET as string;
  await fetch(`${base}/storage/v1/object/${bucket}/${object}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY as string,
    },
  });
}


export async function listStorageObjects(limit = 5): Promise<string[]> {
  const sql = (await import('./db')).getSql();
  const bucket = process.env.STORAGE_BUCKET ?? '';
  const rows = await sql`
    SELECT name FROM storage.objects WHERE bucket_id = ${bucket}
    ORDER BY created_at DESC LIMIT ${limit}
  `;
  return rows.map((row) => String(row.name));
}
