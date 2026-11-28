# Ticket automation (approve = ticket emailed)

How it works: you set `status = approved` on a reservation in Supabase.
1. A database trigger gives the person the next seat number (ES-0001, ES-0002, ...).
2. A Database Webhook calls the `send-ticket` Edge Function.
3. The function emails the ticket through Resend and stamps `ticket_sent_at` (so nobody gets two tickets).

## Step 1 - Database
SQL Editor: run `ticket-setup.sql` once (after `supabase-setup.sql`).

## Step 2 - Email provider (Resend)
1. Create a free account at resend.com and make an API key.
2. IMPORTANT: until you verify your own domain in Resend, it will only deliver to your own email address. To send tickets to the public, add and verify a domain (e.g. eketeconomysummit.com) and use a sender like `tickets@yourdomain.com`.

## Step 3 - Deploy the function
Install the Supabase CLI, then from this folder:
```
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set RESEND_API_KEY=re_xxx \
  FROM_EMAIL="Eket Economy Summit <tickets@yourdomain.com>" \
  WEBHOOK_SECRET=make-up-a-long-random-string \
  EVENT_DATE_TEXT="Saturday, 20 March 2027" \
  EVENT_TIME_TEXT="9:00 AM - 5:00 PM (WAT)" \
  EVENT_VENUE="Your real venue, Eket"
supabase functions deploy send-ticket --no-verify-jwt
```
(`--no-verify-jwt` lets the webhook call it; the WEBHOOK_SECRET protects it instead.)

## Step 4 - Webhook
Dashboard > Database > Webhooks > Create:
- Table: `reservations`, Event: **Update** only
- Type: Supabase Edge Functions > `send-ticket`
- HTTP header: `x-webhook-secret` = the same secret you set above

## Using it
Table Editor > reservations > change `status` to `approved`. The seat number appears and the ticket email goes out within seconds. Check `ticket_sent_at` is filled. If it stays empty, see Edge Functions > send-ticket > Logs.

To reject someone, set `status = rejected` (no email is sent).
