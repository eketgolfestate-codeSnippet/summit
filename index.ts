// @ts-nocheck


// Supabase Edge Function: send-ticket
// Triggered by a Database Webhook on UPDATE of public.reservations.
// Sends the ticket email when a reservation is approved and has a seat number.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY")!;
const FROM_EMAIL = Deno.env.get("FROM_EMAIL") ?? "Eket Economy Summit <onboarding@resend.dev>";
const WEBHOOK_SECRET = Deno.env.get("WEBHOOK_SECRET") ?? "";

const EVENT = {
  name: "Eket Economy Summit",
  date: Deno.env.get("EVENT_DATE_TEXT") ?? "Saturday, 20 March 2027",
  time: Deno.env.get("EVENT_TIME_TEXT") ?? "9:00 AM - 5:00 PM (WAT)",
  venue: Deno.env.get("EVENT_VENUE") ?? "Your Venue Name, Eket, Akwa Ibom State",
};

const esc = (s: string) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

function ticketHtml(r: Record<string, string>) {
  return `<!DOCTYPE html><html><body style="margin:0;background:#f0fdf4;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px;"><tr><td align="center">
    <table width="100%" style="max-width:560px;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #bbf7d0;" cellpadding="0" cellspacing="0">
      <tr><td style="background:#15803d;padding:24px;color:#fff;text-align:center;">
        <div style="font-size:13px;letter-spacing:2px;">OFFICIAL EVENT TICKET</div>
        <div style="font-size:26px;font-weight:900;margin-top:6px;">${EVENT.name.toUpperCase()}</div>
      </td></tr>
      <tr><td style="padding:24px;color:#1f2937;">
        <p style="margin:0 0 4px;font-size:14px;">Congratulations,</p>
        <p style="margin:0 0 16px;font-size:20px;font-weight:bold;color:#166534;">${esc(r.title)} ${esc(r.full_name)}</p>
        <p style="margin:0 0 18px;font-size:14px;">Your registration has been approved. Your seat is confirmed.</p>
        <div style="text-align:center;background:#f0fdf4;border:2px dashed #16a34a;border-radius:12px;padding:18px;margin-bottom:18px;">
          <div style="font-size:12px;color:#166534;font-weight:bold;letter-spacing:1px;">YOUR SEAT NUMBER</div>
          <div style="font-size:40px;font-weight:900;color:#15803d;">${esc(r.seat_number)}</div>
        </div>
        <table width="100%" style="font-size:14px;" cellpadding="6">
          <tr><td style="color:#6b7280;width:90px;">Date</td><td><b>${esc(EVENT.date)}</b></td></tr>
          <tr><td style="color:#6b7280;">Time</td><td><b>${esc(EVENT.time)}</b></td></tr>
          <tr><td style="color:#6b7280;">Venue</td><td><b>${esc(EVENT.venue)}</b></td></tr>
          <tr><td style="color:#6b7280;">Organization</td><td>${esc(r.organization)}</td></tr>
        </table>
        <p style="margin:18px 0 0;font-size:13px;color:#6b7280;">Please present this email (on your phone or printed) at the entrance. This ticket is for one person and is not transferable.</p>
      </td></tr>
      <tr><td style="background:#14532d;color:#bbf7d0;text-align:center;padding:14px;font-size:12px;">&copy; ${new Date().getFullYear()} ${EVENT.name}</td></tr>
    </table>
  </td></tr></table></body></html>`;
}

Deno.serve(async (req) => {
  try {
    // Shared-secret check so only your webhook can call this function
    if (WEBHOOK_SECRET && req.headers.get("x-webhook-secret") !== WEBHOOK_SECRET) {
      return new Response("Unauthorized", { status: 401 });
    }

    const payload = await req.json();
    const r = payload.record;
    if (payload.table !== "reservations" || !r) return new Response("ignored", { status: 200 });

    // Only send once, only when approved with a seat number
    if (r.status !== "approved" || !r.seat_number || r.ticket_sent_at) {
      return new Response("nothing to send", { status: 200 });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [r.email],
        subject: `Your ${EVENT.name} Ticket - Seat ${r.seat_number}`,
        html: ticketHtml(r),
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      return new Response("email failed: " + err, { status: 500 });
    }

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    await admin.from("reservations").update({ ticket_sent_at: new Date().toISOString() }).eq("id", r.id);

    return new Response("ticket sent", { status: 200 });
  } catch (e) {
    console.error(e);
    return new Response("error: " + (e as Error).message, { status: 500 });
  }
});
