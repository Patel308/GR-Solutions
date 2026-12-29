import { contactChannels, siteConfig } from '@/data/siteConfig';
import { createEmailFallback, createLeadStore } from '@/lib/leads/backup.mjs';
import { createLeadHandler } from '@/lib/leads/handler.mjs';

// Website leads: validated here, then forwarded to the destinations switched
// on in the server's environment (Telegram, Google Sheet, CRM webhook). The
// browser also emails each lead through FormSubmit. If that email and every
// destination fail, the form calls here again and the server sends the email
// itself. Every lead is saved to LEAD_STORE_DIR. Set-up: docs/lead-tracking.md.
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const handler = createLeadHandler({
  env: process.env,
  lines: contactChannels,
  store: createLeadStore(process.env.LEAD_STORE_DIR),
  email: createEmailFallback({
    endpoint: process.env.LEAD_EMAIL_ENDPOINT || siteConfig.formEndpoint,
    cc: siteConfig.formNotificationEmail,
    siteUrl: siteConfig.url,
  }),
});

export function POST(request) {
  return handler.post(request);
}

export function GET() {
  return handler.status();
}
