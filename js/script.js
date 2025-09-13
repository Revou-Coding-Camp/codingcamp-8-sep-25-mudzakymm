// Sambutan nama di banner
document.addEventListener("DOMContentLoaded", () => {
  const saved = sessionStorage.getItem("guestName");
  let name = saved || prompt("Masukkan Nama Anda:");
  if (name && name.trim().length > 0) {
    sessionStorage.setItem("guestName", name.trim());
    document.getElementById("welcomeText").innerText = `Hi ${name.trim()}, Welcome To Website`;
  }

  // Toggle nav mobile
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", opened ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  // Jam sekarang
  const nowEl = document.getElementById("currentTime");
  const tick = () => nowEl.textContent = new Date().toString();
  tick();
  setInterval(tick, 1000);
});

// Validasi dan tampilkan hasil
document.getElementById("messageForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const msg = document.getElementById("msg");

  // reset error
  ["err-name","err-email","err-phone","err-msg"].forEach(id => document.getElementById(id).textContent = "");

  let ok = true;

  if (!name.value.trim() || name.value.trim().length < 2){
    document.getElementById("err-name").textContent = "Nama minimal 2 karakter.";
    ok = false;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  if (!emailOk){
    document.getElementById("err-email").textContent = "Email tidak valid.";
    ok = false;
  }

  const phoneOk = /^[0-9+\s()-]{8,}$/.test(phone.value.trim());
  if (!phoneOk){
    document.getElementById("err-phone").textContent = "Nomor telepon tidak valid.";
    ok = false;
  }

  if (!msg.value.trim()){
    document.getElementById("err-msg").textContent = "Pesan wajib diisi.";
    ok = false;
  }

  if (!ok) return;

  document.getElementById("rName").textContent = name.value.trim();
  document.getElementById("rEmail").textContent = email.value.trim();
  document.getElementById("rPhone").textContent = phone.value.trim();
  document.getElementById("rMsg").textContent = msg.value.trim();

  this.reset();
  alert("Pesan berhasil dikirim.");
});
