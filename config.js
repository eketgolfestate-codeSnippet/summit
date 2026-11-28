// ============================================================
//  EKET ECONOMY SUMMIT - EDIT THIS FILE TO CHANGE THE CONTENT
// ============================================================
window.SITE = {
  // ---- Supabase (Project Settings > API) ----
  SUPABASE_URL: "https://vnarzgmzbfdaeqfeirdz.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_2zVJ29wN5sIAcyGO9zqCFQ_i7v0Qtbn",

  // ---- Event details ----
  eventTitle: "Eket Economy Summit",
  eventTheme: "Unlocking Opportunities. Building Wealth. Growing Eket.",
  // ISO format, Nigeria time (WAT = +01:00)
  eventDate: "2027-03-20T09:00:00+01:00",
  eventDateText: "Saturday, 20 June 2027",
  eventTimeText: "9:00 AM - 5:00 PM (WAT)",
  venue: "Villa Marina Hotel, Eket, Akwa Ibom State, Nigeria",

  // ---- Large media (put files in /images and /videos) ----
  heroImage: "images/IMG-20260730-WA0017.jpg",          // large banner image
  gallery: ["images/IMG-20260730-WA0017.jpg", "images/g2.jpg", "images/g3.jpg"],
  // Use an mp4 file path (videos/promo.mp4) OR a YouTube embed link
  video: { type: "youtube", src: "https://www.youtube.com/embed/do7dcgswais?", poster: "images/hero.jpg" },
  // video: { type: "file", src: "videos/promo.mp4", poster: "images/hero.jpg" },

  // ---- Host ----
  host: { name: "Apex Justin", position: "Managing Director, Eket Golf Estate", photo: "images/WhatsApp Image 2026-11-23 at 16.39.28.jpeg" },

  // ---- Speakers ----
  speakers: [
    { name: "Speaker One",   position: "Managing Director, Company A", photo: "images/speaker1.jpg" },
    { name: "Speaker Two",   position: "Commissioner, Ministry of Economy", photo: "images/speaker2.jpg" },
    { name: "Speaker Three", position: "Founder, Company B", photo: "images/speaker3.jpg" },
    { name: "Speaker Four",  position: "Head of Strategy, Company C", photo: "images/speaker4.jpg" },
    { name: "Speaker Five",  position: "Investment Lead, Company D", photo: "images/speaker5.jpg" },
    { name: "Speaker Six",   position: "Economist, Institute E", photo: "images/speaker6.jpg" }
  ],

  // ---- Sponsors (logo = image path; leave "" to show the name as text) ----
  sponsors: [
    { name: "Sponsor One",   logo: "images/IMG-20260730-WA0017.jpg" },
    { name: "Sponsor Two",   logo: "images/sponsors/s2.png" },
    { name: "Sponsor Three", logo: "images/sponsors/s3.png" },
    { name: "Sponsor Four",  logo: "images/sponsors/s4.png" },
    { name: "Sponsor Five",  logo: "images/sponsors/s5.png" },
    { name: "Sponsor Six",   logo: "images/sponsors/s6.png" }
  ],

  contact: { email: "info@eketeconomysummit.com", phone: "+234 800 000 0000" }
};
