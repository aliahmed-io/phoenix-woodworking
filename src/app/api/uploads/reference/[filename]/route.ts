import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';

const UPLOADS_DIR = path.join(process.cwd(), 'data', 'uploads');
const SAFE_FILENAME = /^ref_[a-f0-9]{20}\.(jpg|png|webp)$/;

const CONTENT_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename } = await context.params;
  if (!SAFE_FILENAME.test(filename)) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  }

  const fullPath = path.join(UPLOADS_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  }

  const ext = filename.split('.').pop() ?? 'jpg';
  const contentType = CONTENT_TYPES[ext] ?? 'application/octet-stream';
  const data = fs.readFileSync(fullPath);

  return new NextResponse(data, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
