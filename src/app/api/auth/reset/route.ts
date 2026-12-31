import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { resetPasswordRequestSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createPasswordResetRequest, findUserByEmail } from '@/lib/db';
import { generateId } from '@/lib/auth';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`reset:${ip}`, 8, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many reset requests. Please wait a minute and try again.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = resetPasswordRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Please enter a valid email address.' },
      { status: 400 },
    );
  }

  const user = findUserByEmail(parsed.data.email);
  if (user) {
    const rawToken = crypto.randomBytes(24).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    createPasswordResetRequest({
      id: generateId('rst'),
      email: user.email,
      tokenHash,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        'If an account exists for that email address, password reset instructions have been queued.',
    },
    { status: 200 },
  );
}
