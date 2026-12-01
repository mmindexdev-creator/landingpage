// ============================================================
//  CONTATOS DA MMINDEX — edite só este arquivo.
//  O site inteiro (botões, links e rodapé) lê daqui.
// ============================================================
window.MMINDEX = {
  instagram: "mateusmachado5",                 // só o @, sem o símbolo
  whatsapp: "5547991520392",            // DDI + DDD + número, só dígitos (ex.: 5547999998888)
  whatsappMsg: "Olá! Vim pelo site da MMindex e quero conversar sobre um projeto.",
  email: "mmindex.dev@gmail.com",
  cidade: "Brusque, SC",                     // aparece no rodapé
  responsavel: "Mateus Machado (MMindex)",               // nome do responsável (ou razão social + CNPJ) na política de privacidade
};

// ---- não precisa mexer daqui pra baixo ----
(function () {
  const c = window.MMINDEX;
  const links = {
    instagram: { href: `https://instagram.com/${c.instagram}`, text: `@${c.instagram}` },
    whatsapp: {
      href: `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(c.whatsappMsg)}`,
      text: c.whatsapp.replace(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/, "+$1 ($2) $3-$4"),
    },
    email: { href: `mailto:${c.email}`, text: c.email },
  };
  function apply() {
    document.querySelectorAll("[data-contact]").forEach((el) => {
      const l = links[el.dataset.contact];
      if (!l) return;
      if (el.tagName === "A") {
        el.href = l.href;
        if (!el.href.startsWith("mailto:")) { el.target = "_blank"; el.rel = "noopener"; }
      }
      const t = el.querySelector("[data-contact-text]");
      if (t) t.textContent = l.text;
    });
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    document.querySelectorAll("[data-city]").forEach((el) => (el.textContent = c.cidade));
    document.querySelectorAll("[data-owner]").forEach((el) => (el.textContent = c.responsavel));
    const btn = document.querySelector(".nav-toggle");
    if (btn) btn.addEventListener("click", () => document.body.classList.toggle("nav-open"));
    document.querySelectorAll(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => document.body.classList.remove("nav-open")));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
