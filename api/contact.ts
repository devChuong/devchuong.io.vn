interface ContactBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

interface EnvRecord {
  [key: string]: string | undefined;
}

const DEFAULT_TO_EMAIL = 'devchuong@gmail.com';
const DEFAULT_FROM_EMAIL = 'DevChuong Studio <onboarding@resend.dev>';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getEnv(): EnvRecord {
  return (globalThis as { process?: { env?: EnvRecord } }).process?.env ?? {};
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (forwardedFor) return forwardedFor;

  return 'unknown';
}

function formatTimestampUtc7(date: Date): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      dateStyle: 'short',
      timeStyle: 'medium',
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

// shortcut: reliance on honeypot + Cloudflare WAF instead of Redis rate-limiting; upgrade to Upstash Ratelimit if abuse increases
export async function POST(request: Request): Promise<Response> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return Response.json(
      { ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' },
      { status: 400 }
    );
  }

  const body = rawBody as ContactBody;

  // Honeypot: silently accept bot submissions without calling Resend
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return Response.json({ ok: true }, { status: 200 });
  }

  if (
    typeof body.name !== 'string' ||
    typeof body.email !== 'string' ||
    typeof body.message !== 'string'
  ) {
    return Response.json(
      { ok: false, error: 'Vui lòng điền đầy đủ họ tên, email và nội dung trao đổi.' },
      { status: 400 }
    );
  }

  const cleanName = body.name.trim();
  const cleanEmail = body.email.trim().toLowerCase();
  const cleanMessage = body.message.trim();

  if (cleanName.length < 2 || cleanName.length > 120) {
    return Response.json(
      { ok: false, error: 'Tên cá nhân / doanh nghiệp phải từ 2 đến 120 ký tự.' },
      { status: 400 }
    );
  }

  if (cleanEmail.length > 254 || !EMAIL_REGEX.test(cleanEmail)) {
    return Response.json(
      { ok: false, error: 'Địa chỉ email liên hệ không hợp lệ.' },
      { status: 400 }
    );
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 5000) {
    return Response.json(
      { ok: false, error: 'Nội dung trao đổi phải từ 10 đến 5000 ký tự.' },
      { status: 400 }
    );
  }

  const env = getEnv();
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error('[api/contact] Missing RESEND_API_KEY environment variable');
    return Response.json(
      {
        ok: false,
        error: 'Hệ thống gửi email chưa được cấu hình. Vui lòng liên hệ trực tiếp qua devchuong@gmail.com.',
      },
      { status: 500 }
    );
  }

  const toEmail = env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const clientIp = getClientIp(request);
  const timestamp = formatTimestampUtc7(new Date());

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeMessageHtml = escapeHtml(cleanMessage).replace(/\r?\n/g, '<br />');
  const safeIp = escapeHtml(clientIp);
  const safeTimestamp = escapeHtml(timestamp);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; background: #0f172a; color: #e2e8f0; border-radius: 12px; border: 1px solid #1e293b;">
      <h2 style="margin: 0 0 16px; color: #38bdf8; font-size: 20px;">Liên hệ mới từ devchuong.io.vn</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #94a3b8; width: 140px;">Người gửi:</td>
          <td style="padding: 8px 0; color: #f8fafc; font-weight: 600;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94a3b8;">Email phản hồi:</td>
          <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94a3b8;">Thời gian (UTC+7):</td>
          <td style="padding: 8px 0; color: #cbd5e1;">${safeTimestamp}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94a3b8;">IP nguồn:</td>
          <td style="padding: 8px 0; color: #cbd5e1; font-family: monospace;">${safeIp}</td>
        </tr>
      </table>
      <div style="padding: 16px; background: #020617; border: 1px solid #1e293b; border-radius: 8px;">
        <div style="font-size: 12px; text-transform: uppercase; color: #94a3b8; margin-bottom: 8px;">Nội dung trao đổi</div>
        <div style="font-size: 14px; line-height: 1.6; color: #f1f5f9;">${safeMessageHtml}</div>
      </div>
    </div>
  `.trim();

  const text = [
    'Liên hệ mới từ devchuong.io.vn',
    `Người gửi: ${cleanName}`,
    `Email phản hồi: ${cleanEmail}`,
    `Thời gian (UTC+7): ${timestamp}`,
    `IP nguồn: ${clientIp}`,
    '',
    'Nội dung trao đổi:',
    cleanMessage,
  ].join('\n');

  let resendRes: Response;
  try {
    resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: cleanEmail,
        subject: `[devchuong.io.vn] Liên hệ mới từ ${cleanName}`,
        html,
        text,
      }),
    });
  } catch (err) {
    console.error('[api/contact] Resend network error:', err instanceof Error ? err.message : 'Unknown error');
    return Response.json(
      {
        ok: false,
        error: 'Không thể gửi email lúc này. Vui lòng thử lại sau hoặc gửi trực tiếp tới devchuong@gmail.com.',
      },
      { status: 502 }
    );
  }

  if (!resendRes.ok) {
    const errBody = await resendRes.text().catch(() => '');
    console.error('[api/contact] Resend API error:', resendRes.status, errBody);
    return Response.json(
      {
        ok: false,
        error: 'Không thể gửi email lúc này. Vui lòng thử lại sau hoặc gửi trực tiếp tới devchuong@gmail.com.',
      },
      { status: 502 }
    );
  }

  const data = (await resendRes.json().catch(() => null)) as { id?: string } | null;
  return Response.json({ ok: true, id: data?.id }, { status: 200 });
}
