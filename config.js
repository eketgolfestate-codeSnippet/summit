// ============================================================
//  EKET ECONOMY SUMMIT - EDIT THIS FILE TO CHANGE THE CONTENT
// ============================================================
window.SITE = {
  // ---- Supabase (Project Settings > API) ----
  SUPABASE_URL: "https://vnarzgmzbfdaeqfeirdz.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_2zVJ29wN5sIAcyGO9zqCFQ_i7v0Qtbn",

  // ---- Event details ----
  eventTitle: "Eket Economy Summit",
  eventTheme: "THINKING OUTSIDE THE BOX, AND CHANGING THE NARRATIVE.",
  // ISO format, Nigeria time (WAT = +01:00)
  eventDate: "2027-07-30T10:00:00+01:00",
  eventDateText: "Friday, 30 July 2027",
  eventTimeText: "10:00 AM - 1:00 PM (WAT)",
  venue: "Villa Marina Hotel, Eket, Akwa Ibom State, Nigeria",

    sessions: [
    {
      name: "Morning Session",
      date: "Friday, 30 July 2027",
      time: "10:00 AM - 1:00 PM",
      venue: "Conference /round table and engagement. Villa Marina Hotel, Eket, Akwa Ibom State"
    },
    {
      name: "Evening Session",
      date: "Friday, 30 July 2027",
      time: "6:00 PM - 9:00 PM",
      venue: " Dinner & meet and greet(connect). Villa Marina Hotel, Eket, Akwa Ibom State"
    }
  ],
  // ---- Large media (put files in /images and /videos) ----
  heroImage: "images/IMG-20260730-WA0017.jpg",          // large banner image
  gallery: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP_P6Xa3A0b8bizUUaTOvt0CVkudFHTmgjP-dGYdHIng&s=10  ", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLFpgr8IZstwWrgJSRjsp-2yGoX9_ZnkSrqPr_qdNfVw&s=10", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDk0ot-wavbcHSPul2KCafrKm9_PELeeaJMdrwCAsgyw&s=10"],
  // Use an mp4 file path (videos/promo.mp4) OR a YouTube embed link
  video: { type: "youtube", src: "https://www.youtube.com/embed/do7dcgswais?", poster: "images/hero.jpg" },
  // video: { type: "file", src: "videos/promo.mp4", poster: "images/hero.jpg" },

  // ---- Host ----
  host: { name: "NO NAME", position: "Managing Director, Company A", photo: "images/WhatsApp Ima" },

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
