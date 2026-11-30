const VTC_CONFIG = {
  phone: "+33658070936",
  phoneDisplay: "06 58 07 09 36",
  email: "oukrid@hotmail.com",
  whatsapp: "33658070936"
};

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.textContent = opened ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-phone]").forEach(el => {
  el.href = "tel:" + VTC_CONFIG.phone;
  if (el.dataset.phone === "text") el.textContent = VTC_CONFIG.phoneDisplay;
});
document.querySelectorAll("[data-email]").forEach(el => {
  el.href = "mailto:" + VTC_CONFIG.email;
  if (el.dataset.email === "text") el.textContent = VTC_CONFIG.email;
});
document.querySelectorAll("[data-whatsapp]").forEach(el => {
  el.href = "https://wa.me/" + VTC_CONFIG.whatsapp;
  el.target = "_blank";
  el.rel = "noopener";
});

const form = document.getElementById("booking-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const message = [
    "Bonjour, je souhaite demander un devis VTC.",
    "",
    "Nom : " + data.name,
    "Téléphone : " + data.phone,
    "Départ : " + data.from,
    "Destination : " + data.to,
    "Date : " + data.date,
    "Heure : " + (data.time || "À préciser"),
    "Passagers : " + data.passengers,
    "Type : " + data.type,
    "Informations : " + (data.message || "Aucune")
  ].join("\n");

  if (VTC_CONFIG.email) {
    const subject = encodeURIComponent("Demande de devis VTC");
    window.location.href = "mailto:" + VTC_CONFIG.email + "?subject=" + subject + "&body=" + encodeURIComponent(message);
    status.textContent = "Votre application e-mail va s'ouvrir. Vérifiez puis envoyez votre demande.";
  } else if (VTC_CONFIG.whatsapp) {
    window.open("https://wa.me/" + VTC_CONFIG.whatsapp + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    status.textContent = "WhatsApp va s'ouvrir avec votre demande préremplie.";
  } else {
    status.textContent = "Le formulaire est prêt. Ajoutez votre adresse e-mail ou votre numéro WhatsApp dans script.js pour recevoir les demandes.";
  }
});

const SIM_RATES = {
  uber: { base: 1.20, km: 1.20, min: 0.30, minFare: 6.00, label: "Uber · UberX" },
  bolt: { base: 2.00, km: 1.35, min: 0.37, minFare: 5.90, label: "Bolt · Standard" }
};

const simKm = document.getElementById("sim-km");
if (simKm) {
  const simKmOut = document.getElementById("sim-km-out");
  const simMin = document.getElementById("sim-min");
  const eur = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

  function updateSim() {
    const km = parseInt(simKm.value, 10);
    const min = parseInt(simMin.value, 10) || 1;
    simKmOut.textContent = km + " km";
    for (const key of ["uber", "bolt"]) {
      const r = SIM_RATES[key];
      let price = r.base + km * r.km + min * r.min;
      const capped = price < r.minFare;
      price = Math.max(price, r.minFare);
      document.getElementById("price-" + key).textContent = eur(price);
      document.getElementById("detail-" + key).textContent =
        km + " km · " + min + " min" + (capped ? " — tarif minimum appliqué" : "");
    }
  }

  simKm.addEventListener("input", () => {
    simMin.value = Math.max(1, Math.round(parseInt(simKm.value, 10) * 1.9));
    updateSim();
  });
  simMin.addEventListener("input", updateSim);
  document.querySelectorAll(".sim-presets button").forEach(btn => {
    btn.addEventListener("click", () => {
      simKm.value = btn.dataset.km;
      simMin.value = btn.dataset.min;
      updateSim();
    });
  });
  updateSim();
}

const floating = document.getElementById("floating-contact");
if (VTC_CONFIG.whatsapp) {
  floating.href = "https://wa.me/" + VTC_CONFIG.whatsapp;
  floating.target = "_blank";
  floating.rel = "noopener";
  floating.setAttribute("aria-label", "Contacter par WhatsApp");
}
