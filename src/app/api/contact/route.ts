import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createContactInquiry } from '@/lib/db';
import { generateId } from '@/lib/auth';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 10, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many messages sent. Please wait a minute and try again.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Please check your input.';
    return NextResponse.json(
      { error: firstIssue, issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const inquiry = createContactInquiry({
    id: generateId('inq'),
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(
    {
      ok: true,
      id: inquiry.id,
      message: 'Thank you for your inquiry! We will get back to you within 48 hours.',
    },
    { status: 201 },
  );
}
