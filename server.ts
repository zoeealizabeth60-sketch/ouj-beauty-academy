import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import Database from 'better-sqlite3';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Resolve SQLite DB path safely
const rawDbPath = process.env.DATABASE_PATH?.trim() || './data/ouj_leads.db';
const dbPath = path.resolve(process.cwd(), rawDbPath);
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    country_code TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    whatsapp_e164 TEXT NOT NULL,
    email TEXT NOT NULL,
    learning_goal TEXT NOT NULL,
    message TEXT,
    consent_accepted INTEGER NOT NULL DEFAULT 1,
    lead_status TEXT NOT NULL DEFAULT 'new',
    whatsapp_status TEXT NOT NULL DEFAULT 'pending',
    whatsapp_message_id TEXT,
    whatsapp_error TEXT,
    email_status TEXT NOT NULL DEFAULT 'pending',
    email_message_id TEXT,
    email_error TEXT,
    admin_email_status TEXT NOT NULL DEFAULT 'pending',
    admin_email_error TEXT,
    created_at TEXT NOT NULL
  );
`);

type ChannelStatus = 'sent' | 'failed' | 'not_configured';

interface ChannelResult {
  status: ChannelStatus;
  messageId: string | null;
  error: string | null;
}

interface LeadPayload {
  fullName: string;
  countryCode: string;
  whatsappNumber: string;
  email: string;
  learningGoal: string;
  message: string;
  consentAccepted: boolean;
}

const ALLOWED_GOALS = new Set([
  'Start a Freelance Makeup Career',
  'Master Personal & Everyday Makeup',
  'Bridal & Party Artistry Specialization',
  'Launch a Home Beauty Studio',
  'Complete Beginner Foundations',
]);

// Simple sliding-window rate limiter per IP
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `OUJ-${year}-${token}`;
}

function validateLeadInput(body: unknown): { ok: true; data: LeadPayload; e164Digits: string } | { ok: false; errors: Record<string, string> } {
  if (!body || typeof body !== 'object') {
    return { ok: false, errors: { form: 'Invalid request payload.' } };
  }

  const raw = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = typeof raw.fullName === 'string' ? raw.fullName.trim() : '';
  const countryCode = typeof raw.countryCode === 'string' ? raw.countryCode.trim() : '+92';
  const whatsappRaw = typeof raw.whatsappNumber === 'string' ? raw.whatsappNumber.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  const learningGoal = typeof raw.learningGoal === 'string' ? raw.learningGoal.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim().slice(0, 1000) : '';
  const consentAccepted = raw.consentAccepted === true;

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Please enter your full name (2–120 characters).';
  }

  if (!/^\+\d{1,4}$/.test(countryCode)) {
    errors.countryCode = 'Please select a valid country calling code.';
  }

  const localDigits = whatsappRaw.replace(/\D/g, '').replace(/^0+/, '');
  if (localDigits.length < 7 || localDigits.length > 14) {
    errors.whatsappNumber = 'Please enter a valid WhatsApp number (7–14 digits).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!learningGoal || !ALLOWED_GOALS.has(learningGoal)) {
    errors.learningGoal = 'Please select your preferred learning goal.';
  }

  if (!consentAccepted) {
    errors.consentAccepted = 'Please confirm permission for OUJ to contact you regarding enrollment.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const ccDigits = countryCode.replace(/\D/g, '');
  const e164Digits = `${ccDigits}${localDigits}`;

  return {
    ok: true,
    data: {
      fullName,
      countryCode,
      whatsappNumber: localDigits,
      email,
      learningGoal,
      message,
      consentAccepted,
    },
    e164Digits,
  };
}

async function sendWhatsAppConfirmation(name: string, recipientE164Digits: string): Promise<ChannelResult> {
  const accessToken = process.env.WHATSAPP_CLOUD_API_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();

  if (!accessToken || !phoneNumberId) {
    return {
      status: 'not_configured',
      messageId: null,
      error: 'WhatsApp Cloud API credentials (WHATSAPP_CLOUD_API_ACCESS_TOKEN / WHATSAPP_PHONE_NUMBER_ID) are not configured.',
    };
  }

  const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`;

  const messageText = [
    `Hello ${name}!`,
    '',
    'Thank you for your interest in OUJ — Online Beautician Academy.',
    '',
    "We've successfully received your enrollment inquiry.",
    '',
    'Our team will guide you through the next steps of your beauty learning journey.',
    '',
    'Thank you for choosing OUJ!',
  ].join('\n');

  const payload = templateName
    ? {
        messaging_product: 'whatsapp',
        to: recipientE164Digits,
        type: 'template',
        template: {
          name: templateName,
          language: { code: 'en' },
          components: [
            {
              type: 'body',
              parameters: [{ type: 'text', text: name }],
            },
          ],
        },
      }
    : {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: recipientE164Digits,
        type: 'text',
        text: {
          preview_url: false,
          body: messageText,
        },
      };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const json = (await response.json().catch(() => ({}))) as {
      messages?: Array<{ id?: string }>;
      error?: { message?: string };
    };

    if (!response.ok) {
      return {
        status: 'failed',
        messageId: null,
        error: json.error?.message || `WhatsApp Cloud API returned HTTP ${response.status}.`,
      };
    }

    return {
      status: 'sent',
      messageId: json.messages?.[0]?.id || null,
      error: null,
    };
  } catch (err) {
    return {
      status: 'failed',
      messageId: null,
      error: err instanceof Error ? err.message : 'Network error connecting to WhatsApp Cloud API.',
    };
  }
}

async function sendEmailViaProvider(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<ChannelResult> {
  const apiKey = process.env.EMAIL_SERVICE_API_KEY?.trim();
  const provider = (process.env.EMAIL_PROVIDER?.trim() || 'resend').toLowerCase();
  const fromAddress = process.env.EMAIL_FROM_ADDRESS?.trim() || 'admissions@oujacademy.com';

  if (!apiKey) {
    return {
      status: 'not_configured',
      messageId: null,
      error: 'Transactional email API key (EMAIL_SERVICE_API_KEY) is not configured.',
    };
  }

  try {
    if (provider === 'sendgrid') {
      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: params.to }] }],
          from: { email: fromAddress, name: 'OUJ — Online Beautician Academy' },
          subject: params.subject,
          content: [
            { type: 'text/plain', value: params.text },
            { type: 'text/html', value: params.html },
          ],
        }),
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        return {
          status: 'failed',
          messageId: null,
          error: `SendGrid returned HTTP ${response.status}${errText ? `: ${errText.slice(0, 180)}` : '.'}`,
        };
      }

      return {
        status: 'sent',
        messageId: response.headers.get('x-message-id') || null,
        error: null,
      };
    }

    // Default: Resend
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `OUJ Academy <${fromAddress}>`,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
    });

    const json = (await response.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!response.ok) {
      return {
        status: 'failed',
        messageId: null,
        error: json.message || `Email provider returned HTTP ${response.status}.`,
      };
    }

    return {
      status: 'sent',
      messageId: json.id || null,
      error: null,
    };
  } catch (err) {
    return {
      status: 'failed',
      messageId: null,
      error: err instanceof Error ? err.message : 'Network error sending email.',
    };
  }
}

async function sendVisitorConfirmationEmail(lead: {
  referenceCode: string;
  fullName: string;
  email: string;
  learningGoal: string;
}): Promise<ChannelResult> {
  const safeName = escapeHtml(lead.fullName);
  const safeGoal = escapeHtml(lead.learningGoal);
  const safeRef = escapeHtml(lead.referenceCode);
  const officialWhatsApp = process.env.WHATSAPP_BUSINESS_NUMBER?.trim() || 'Official WhatsApp channel pending configuration';

  const subject = 'Your OUJ Enrollment Inquiry Has Been Received';

  const html = `
    <div style="font-family: Georgia, serif; background-color: #FFF5F8; padding: 36px 20px; color: #351C2A;">
      <div style="max-width: 580px; margin: 0 auto; background: #FFFFFF; border: 1px solid #FCE7EF; padding: 40px;">
        <p style="font-family: sans-serif; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #D83F7D; margin: 0 0 12px;">OUJ — Online Beautician Academy</p>
        <h1 style="font-size: 28px; line-height: 1.25; margin: 0 0 20px; color: #351C2A;">Thank you, ${safeName}.</h1>
        <p style="font-family: sans-serif; font-size: 15px; line-height: 1.65; color: #4B2E3E; margin: 0 0 16px;">
          We have successfully received your enrollment inquiry for <strong>OUJ — Online Beautician Academy</strong>.
        </p>
        <div style="background: #FFF5F8; border: 1px solid #F16B9B; padding: 18px 20px; margin: 22px 0; font-family: sans-serif; font-size: 14px;">
          <p style="margin: 0 0 8px;"><strong>Reference Number:</strong> ${safeRef}</p>
          <p style="margin: 0;"><strong>Preferred Learning Goal:</strong> ${safeGoal}</p>
        </div>
        <p style="font-family: sans-serif; font-size: 14px; line-height: 1.65; color: #4B2E3E; margin: 0 0 16px;">
          <strong>About the Program:</strong> OUJ offers 28 structured online classes designed to teach skincare preparation, complexion work, eye artistry, bridal &amp; soft glam, hygiene, and home studio foundations from home.
        </p>
        <p style="font-family: sans-serif; font-size: 14px; line-height: 1.65; color: #4B2E3E; margin: 0 0 24px;">
          <strong>Next Steps:</strong> Our admissions team will reach out via WhatsApp or email to walk you through enrollment details and answer any questions.
        </p>
        <hr style="border: none; border-top: 1px solid #FCE7EF; margin: 24px 0;" />
        <p style="font-family: sans-serif; font-size: 12px; color: #6D4E5E; margin: 0;">
          OUJ Admissions · WhatsApp Support: ${escapeHtml(officialWhatsApp)}
        </p>
      </div>
    </div>
  `;

  const text = [
    `Hello ${lead.fullName},`,
    '',
    'Thank you for your interest in OUJ — Online Beautician Academy.',
    `We have received your enrollment inquiry (Reference: ${lead.referenceCode}).`,
    `Preferred Learning Goal: ${lead.learningGoal}`,
    '',
    'About OUJ: 28 structured online classes covering skincare, complexion, eyes, bridal & soft glam, and professional beauty practice from home.',
    'Next Steps: Our team will reach out to guide you through enrollment.',
    '',
    `Official Contact: ${officialWhatsApp}`,
  ].join('\n');

  return sendEmailViaProvider({ to: lead.email, subject, html, text });
}

async function sendAdminLeadNotification(lead: {
  referenceCode: string;
  fullName: string;
  whatsappFormatted: string;
  email: string;
  learningGoal: string;
  message: string;
  createdAt: string;
}): Promise<ChannelResult> {
  const adminEmail = process.env.ADMIN_EMAIL_ADDRESS?.trim();
  if (!adminEmail) {
    return {
      status: 'not_configured',
      messageId: null,
      error: 'Admin email address (ADMIN_EMAIL_ADDRESS) is not configured.',
    };
  }

  const subject = `New OUJ Enrollment Lead: ${lead.fullName} (${lead.referenceCode})`;
  const html = `
    <div style="font-family: sans-serif; color: #351C2A; padding: 24px;">
      <h2 style="margin-top: 0;">New Enrollment Inquiry — ${escapeHtml(lead.referenceCode)}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(lead.fullName)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>WhatsApp</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(lead.whatsappFormatted)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(lead.email)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Learning Goal</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(lead.learningGoal)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Submitted At</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(lead.createdAt)}</td></tr>
        <tr><td style="padding: 8px;"><strong>Message</strong></td><td style="padding: 8px;">${escapeHtml(lead.message || '—')}</td></tr>
      </table>
    </div>
  `;

  const text = [
    `New OUJ Enrollment Lead (${lead.referenceCode})`,
    `Name: ${lead.fullName}`,
    `WhatsApp: ${lead.whatsappFormatted}`,
    `Email: ${lead.email}`,
    `Learning Goal: ${lead.learningGoal}`,
    `Submitted At: ${lead.createdAt}`,
    `Message: ${lead.message || 'None'}`,
  ].join('\n');

  return sendEmailViaProvider({ to: adminEmail, subject, html, text });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  // Public integration configuration readiness check (never exposes credentials)
  app.get('/api/health', (_req: Request, res: Response) => {
    const whatsappConfigured = Boolean(
      process.env.WHATSAPP_CLOUD_API_ACCESS_TOKEN?.trim() &&
        process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()
    );
    const emailConfigured = Boolean(process.env.EMAIL_SERVICE_API_KEY?.trim());
    const adminConfigured = Boolean(process.env.ADMIN_EMAIL_ADDRESS?.trim());

    res.json({
      ok: true,
      database: 'sqlite',
      integrations: {
        whatsappConfigured,
        emailConfigured,
        adminNotificationConfigured: emailConfigured && adminConfigured,
        officialWhatsAppDisplay: process.env.WHATSAPP_BUSINESS_NUMBER?.trim() || null,
      },
    });
  });

  // Create enrollment lead + trigger automated WhatsApp & Email workflow
  app.post('/api/leads', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many enrollment attempts from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const validation = validateLeadInput(req.body);
    if (!validation.ok) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const { data, e164Digits } = validation;
    const referenceCode = generateReferenceCode();
    const createdAt = new Date().toISOString();
    const whatsappFormatted = `${data.countryCode} ${data.whatsappNumber}`;

    try {
      const insertStmt = db.prepare(`
        INSERT INTO leads (
          reference_code, full_name, country_code, whatsapp_number, whatsapp_e164,
          email, learning_goal, message, consent_accepted, lead_status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)
      `);

      insertStmt.run(
        referenceCode,
        data.fullName,
        data.countryCode,
        data.whatsappNumber,
        e164Digits,
        data.email,
        data.learningGoal,
        data.message,
        data.consentAccepted ? 1 : 0,
        createdAt
      );
    } catch (dbErr) {
      console.error('Database write error:', dbErr);
      res.status(500).json({
        error: 'We could not store your inquiry right now. Please try again shortly.',
      });
      return;
    }

    // Trigger automated WhatsApp, visitor email, and admin notification in parallel
    const [whatsappResult, emailResult, adminEmailResult] = await Promise.all([
      sendWhatsAppConfirmation(data.fullName, e164Digits),
      sendVisitorConfirmationEmail({
        referenceCode,
        fullName: data.fullName,
        email: data.email,
        learningGoal: data.learningGoal,
      }),
      sendAdminLeadNotification({
        referenceCode,
        fullName: data.fullName,
        whatsappFormatted,
        email: data.email,
        learningGoal: data.learningGoal,
        message: data.message,
        createdAt,
      }),
    ]);

    const updateStmt = db.prepare(`
      UPDATE leads
      SET whatsapp_status = ?, whatsapp_message_id = ?, whatsapp_error = ?,
          email_status = ?, email_message_id = ?, email_error = ?,
          admin_email_status = ?, admin_email_error = ?
      WHERE reference_code = ?
    `);

    updateStmt.run(
      whatsappResult.status,
      whatsappResult.messageId,
      whatsappResult.error,
      emailResult.status,
      emailResult.messageId,
      emailResult.error,
      adminEmailResult.status,
      adminEmailResult.error,
      referenceCode
    );

    res.status(201).json({
      saved: true,
      lead: {
        referenceCode,
        fullName: data.fullName,
        whatsappFormatted,
        email: data.email,
        learningGoal: data.learningGoal,
        createdAt,
        leadStatus: 'new',
      },
      notifications: {
        whatsapp: whatsappResult,
        email: emailResult,
        adminNotification: adminEmailResult,
      },
      officialWhatsAppNumber: process.env.WHATSAPP_BUSINESS_NUMBER?.trim() || null,
    });
  });

  // Retry failed notifications for an existing lead
  app.post('/api/leads/:referenceCode/retry', async (req: Request, res: Response) => {
    const referenceCode = String(req.params.referenceCode || '').trim();
    if (!/^OUJ-\d{4}-[A-F0-9]{6}$/.test(referenceCode)) {
      res.status(400).json({ error: 'Invalid reference code format.' });
      return;
    }

    const existing = db
      .prepare('SELECT * FROM leads WHERE reference_code = ?')
      .get(referenceCode) as
      | {
          reference_code: string;
          full_name: string;
          whatsapp_e164: string;
          email: string;
          learning_goal: string;
          whatsapp_status: ChannelStatus;
          whatsapp_message_id: string | null;
          whatsapp_error: string | null;
          email_status: ChannelStatus;
          email_message_id: string | null;
          email_error: string | null;
        }
      | undefined;

    if (!existing) {
      res.status(404).json({ error: 'Enrollment inquiry not found.' });
      return;
    }

    const whatsappResult: ChannelResult =
      existing.whatsapp_status === 'sent'
        ? { status: 'sent', messageId: existing.whatsapp_message_id, error: null }
        : await sendWhatsAppConfirmation(existing.full_name, existing.whatsapp_e164);

    const emailResult: ChannelResult =
      existing.email_status === 'sent'
        ? { status: 'sent', messageId: existing.email_message_id, error: null }
        : await sendVisitorConfirmationEmail({
            referenceCode: existing.reference_code,
            fullName: existing.full_name,
            email: existing.email,
            learningGoal: existing.learning_goal,
          });

    db.prepare(`
      UPDATE leads
      SET whatsapp_status = ?, whatsapp_message_id = ?, whatsapp_error = ?,
          email_status = ?, email_message_id = ?, email_error = ?
      WHERE reference_code = ?
    `).run(
      whatsappResult.status,
      whatsappResult.messageId,
      whatsappResult.error,
      emailResult.status,
      emailResult.messageId,
      emailResult.error,
      referenceCode
    );

    res.json({
      referenceCode,
      notifications: {
        whatsapp: whatsappResult,
        email: emailResult,
      },
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OUJ Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start OUJ Academy server:', err);
  process.exit(1);
});
