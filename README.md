# Eket Economy Summit Website

Tailwind CSS + vanilla JavaScript + Supabase. No build step.

## Folder structure
```
index.html          page layout
app.js              logic (modal, countdown, forms, carousel)
config.js           ALL editable content + Supabase keys
logo.svg            site logo / favicon
supabase-setup.sql  database tables
images/             hero.jpg, g1-g3.jpg, host.jpg, speaker1-6.jpg, sponsors/s1-s6.png
videos/             promo.mp4 (optional)
```

## Setup
1. Create a free project at supabase.com.
2. SQL Editor > paste `supabase-setup.sql` > Run.
3. Project Settings > API: copy the Project URL and the `anon` public key into `config.js`.
4. Put your photos in `images/` (missing photos show initials automatically).
5. Edit the event date, venue, host, speakers and sponsors in `config.js`.
6. Open `index.html`, or deploy the folder free on Netlify / Vercel / GitHub Pages.

## Reservations and tickets
Registrations land in the `reservations` table (Table Editor). Approve someone by setting `status = approved` and typing their `seat_number`.

Sending the ticket email automatically needs a server step, because a browser page cannot safely send email. Options:
- Supabase Edge Function + Resend, triggered by a Database Webhook when `status` changes to approved.
- Or copy approved emails from the table and send tickets manually.

## Notes
- Visitors can only insert rows; they cannot read anyone's data (Row Level Security).
- The anon key is meant to be public. Never put the `service_role` key in this site.
