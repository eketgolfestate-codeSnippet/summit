(() => {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);

  // ---------- Supabase ----------
  const configured = S.SUPABASE_URL && !S.SUPABASE_URL.includes("YOUR-PROJECT");
  const sb = configured ? window.supabase.createClient(S.SUPABASE_URL, S.SUPABASE_ANON_KEY) : null;

  async function save(table, row) {
    if (!sb) throw new Error("Supabase is not configured yet. Add your keys in config.js.");
    const { error } = await sb.from(table).insert(row);
    if (error) throw error;
  }

  // ---------- Helpers ----------
  const initials = (n) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  function avatar(name, photo, cls) {
    const wrap = document.createElement("div");
    wrap.className = cls + " bg-brand-100 text-brand-700 font-display font-black flex items-center justify-center overflow-hidden";
    const fallback = () => { wrap.innerHTML = ""; wrap.textContent = initials(name); };
    if (!photo) { fallback(); return wrap; }
    const img = document.createElement("img");
    img.src = photo; img.alt = name; img.className = "w-full h-full object-cover";
    img.onerror = fallback;
    wrap.appendChild(img);
    return wrap;
  }

  // ---------- Fill content ----------
  $("eventTitle").textContent = S.eventTitle;
  $("eventTheme").textContent = S.eventTheme;
  // Event sessions
  S.sessions.forEach((s) => {
    const block = document.createElement("div");
    block.innerHTML = `
    <h3 class="font-display font-extrabold text-xl md:text-2xl mb-3 flex items-center gap-3">
      <span class="h-1 w-8 bg-brand-400 rounded"></span>${s.name}
    </h3>
    <div class="grid md:grid-cols-3 gap-4">
      <div class="bg-white/10 border border-white/20 rounded-2xl p-4">
        <p class="text-xs uppercase font-bold text-brand-200">Date</p>
        <p class="font-semibold">${s.date}</p>
      </div>
      <div class="bg-white/10 border border-white/20 rounded-2xl p-4">
        <p class="text-xs uppercase font-bold text-brand-200">Time</p>
        <p class="font-semibold">${s.time}</p>
      </div>
      <div class="bg-white/10 border border-white/20 rounded-2xl p-4">
        <p class="text-xs uppercase font-bold text-brand-200">Venue</p>
        <p class="font-semibold">${s.venue}</p>
      </div>
    </div>`;
    $("sessions").appendChild(block);
  });
  $("ftEmail").textContent = S.contact.email;
  $("ftPhone").textContent = S.contact.phone;
  $("ftVenue").textContent = S.venue;
  $("yr").textContent = new Date().getFullYear();
  $("heroImg").src = S.heroImage;

  // Video
  const vb = $("videoBox");
  if (S.video.type === "file") {
    vb.innerHTML = `<video class="w-full h-full object-cover" controls preload="metadata" poster="${S.video.poster || ""}"><source src="${S.video.src}" type="video/mp4"></video>`;
  } else {
    vb.innerHTML = `<iframe class="w-full h-full" src="${S.video.src}" title="Event video" allowfullscreen loading="lazy"></iframe>`;
  }

  // Gallery
  S.gallery.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src; img.alt = "Event photo " + (i + 1); img.loading = "lazy";
    img.className = "w-full h-full object-cover rounded-2xl shadow " + (i === 0 ? "col-span-2 aspect-video" : "aspect-square");
    img.onerror = () => { img.className += " bg-brand-100"; img.removeAttribute("src"); };
    $("galleryBox").appendChild(img);
  });

  // Host
  const hb = $("hostBox");
  hb.appendChild(avatar(S.host.name, S.host.photo, "h-40 w-40 md:h-52 md:w-52 rounded-full ring-4 ring-brand-600 text-5xl shrink-0"));
  const ht = document.createElement("div");
  ht.innerHTML = `<p class="text-brand-600 font-bold uppercase text-sm">Hosted by</p>
    <h3 class="font-display font-extrabold text-2xl md:text-4xl text-brand-800 mt-1">${S.host.name}</h3>
    <p class="mt-2 text-gray-600 text-lg">${S.host.position}</p>`;
  hb.appendChild(ht);

  // Speakers
  S.speakers.forEach((sp) => {
    const card = document.createElement("div");
    card.className = "text-center group";
    card.appendChild(avatar(sp.name, sp.photo, "mx-auto aspect-square w-full max-w-[220px] rounded-3xl text-4xl shadow-md group-hover:shadow-xl group-hover:-translate-y-1 transition"));
    const t = document.createElement("div");
    t.innerHTML = `<h3 class="font-display font-extrabold text-brand-800 mt-4">${sp.name}</h3><p class="text-sm text-gray-600">${sp.position}</p>`;
    card.appendChild(t);
    $("speakerGrid").appendChild(card);
  });

  // Sponsors carousel (duplicated for seamless loop)
  const logos = [...S.sponsors, ...S.sponsors];
  logos.forEach((sp) => {
    const box = document.createElement("div");
    box.className = "h-24 w-44 md:w-56 shrink-0 mx-3 bg-white border border-brand-100 rounded-2xl flex items-center justify-center p-4";
    const txt = () => { box.innerHTML = `<span class="font-display font-extrabold text-brand-700 text-center">${sp.name}</span>`; };
    if (sp.logo) {
      const im = document.createElement("img");
      im.src = sp.logo; im.alt = sp.name; im.className = "max-h-full max-w-full object-contain";
      im.onerror = txt; box.appendChild(im);
    } else txt();
    $("sponsorTrack").appendChild(box);
  });

  // ---------- Navbar mobile menu ----------
  $("menuBtn").onclick = () => $("mobileMenu").classList.toggle("hidden");
  document.querySelectorAll("#mobileMenu a").forEach((a) => (a.onclick = () => $("mobileMenu").classList.add("hidden")));

  // ---------- Countdown ----------
  const target = new Date(S.eventDate).getTime();
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) { $("countdown").classList.add("hidden"); $("cdEnded").classList.remove("hidden"); return; }
    $("cd-d").textContent = pad(Math.floor(diff / 864e5));
    $("cd-h").textContent = pad(Math.floor(diff / 36e5) % 24);
    $("cd-m").textContent = pad(Math.floor(diff / 6e4) % 60);
    $("cd-s").textContent = pad(Math.floor(diff / 1e3) % 60);
  }
  tick(); setInterval(tick, 1000);

  // ---------- Modal ----------
  const modal = $("modal");
  function openModal() {
    $("reserveForm").classList.remove("hidden"); $("thanks").classList.add("hidden");
    modal.classList.remove("hidden"); modal.classList.add("flex"); document.body.classList.add("modal-open");
  }
  function closeModal() {
    modal.classList.add("hidden"); modal.classList.remove("flex"); document.body.classList.remove("modal-open");
  }
  document.querySelectorAll("[data-open-modal]").forEach((b) => (b.onclick = openModal));
  $("closeModal").onclick = closeModal; $("doneBtn").onclick = closeModal;
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  const formData = (form) => Object.fromEntries(new FormData(form).entries());
  function note(el, text, ok) {
    el.textContent = text; el.classList.remove("hidden", "text-red-600", "text-brand-700");
    el.classList.add(ok ? "text-brand-700" : "text-red-600");
  }

  // Seat reservation
  $("reserveForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = $("reserveBtn"); const err = $("reserveErr");
    err.classList.add("hidden"); btn.disabled = true; btn.textContent = "Submitting...";
    const d = formData(e.target); d.age = parseInt(d.age, 10);
    try {
      await save("reservations", d);
      e.target.reset();
      e.target.classList.add("hidden"); $("thanks").classList.remove("hidden");
    } catch (ex) {
      const dup = ex && ex.code === "23505";
      note(err, dup ? "This email has already been registered." : (ex.message || "Something went wrong. Try again."), false);
    } finally { btn.disabled = false; btn.textContent = "Submit Reservation"; }
  });

  // Sponsor form
  $("sponsorForm").addEventListener("submit", async (e) => {
    e.preventDefault(); const m = $("sponsorMsg");
    try { await save("sponsors", formData(e.target)); e.target.reset(); note(m, "Thank you! Our team will contact you shortly.", true); }
    catch (ex) { note(m, ex.message || "Could not submit. Try again.", false); }
  });

  // Feedback form
  $("feedbackForm").addEventListener("submit", async (e) => {
    e.preventDefault(); const m = $("feedbackMsg"); const d = formData(e.target); d.rating = parseInt(d.rating, 10);
    try { await save("feedback", d); e.target.reset(); note(m, "Thank you for your feedback!", true); }
    catch (ex) { note(m, ex.message || "Could not send. Try again.", false); }
  });
})();
