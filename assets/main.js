/* Аналітика: підключіть GA4 або Plausible — події підуть туди. */
function track(name, data = {}) {
  if (window.gtag) window.gtag("event", name, data);
  if (window.plausible) window.plausible(name, { props: data });
}
document.querySelectorAll("[data-track]").forEach((el) =>
  el.addEventListener("click", () => track(el.dataset.track, { href: el.getAttribute("href") }))
);

/* Масштабування живих прев'ю (iframe) на сторінках кейсів */
function scaleFrames() {
  document.querySelectorAll(".frame, .phone-s.live").forEach((box) => {
    const f = box.querySelector("iframe");
    if (!f) return;
    const base = parseInt(f.getAttribute("width"), 10) || 1280;
    f.style.transform = `scale(${box.clientWidth / base})`;
  });
}
window.addEventListener("resize", scaleFrames);
window.addEventListener("load", scaleFrames);
scaleFrames();

/* Шапка: тонка лінія після початку прокрутки */
const header = document.querySelector("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Повноекранне меню (планшети й телефони) */
const menuBtn = document.querySelector(".menu-btn");
const menuPanel = document.querySelector(".menu-panel");
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  for (const region of document.querySelectorAll("header, main, footer, .skip, .m-cta")) region.inert = open;
  if (!open && menuPanel.contains(document.activeElement)) menuBtn.focus();
  menuPanel.inert = !open;
  menuPanel.setAttribute("aria-hidden", !open);
  if (open) menuPanel.querySelector("a")?.focus();
}
if (menuBtn && menuPanel) {
  menuPanel.inert = true;
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  menuPanel.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); }
  });
  /* Якщо вікно розширили до десктопа з відкритим меню — закриваємо його. */
  matchMedia("(min-width: 1081px)").addEventListener("change", (e) => {
    if (e.matches && document.body.classList.contains("menu-open")) setMenu(false);
  });
}

/* Мобільна кнопка «Обговорити проєкт»: з'являється після першого екрана,
   ховається біля форми та футера, щоб не перекривати поля. */
const mobileCta = document.querySelector("[data-mcta]");
const heroBlock = document.querySelector(".hero, .case-hero");
const blockers = [...document.querySelectorAll("#contact, .site-footer, .cta-band")];
if (mobileCta && heroBlock && "IntersectionObserver" in window) {
  const state = new Map();
  const update = () => {
    const heroVisible = state.get(heroBlock) ?? true;
    const blocked = blockers.some((b) => state.get(b));
    mobileCta.classList.toggle("is-visible", !heroVisible && !blocked);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => state.set(e.target, e.isIntersecting));
    update();
  }, { rootMargin: "0px 0px -10% 0px" });
  [heroBlock, ...blockers].forEach((el) => io.observe(el));
}

/* Обидві форми використовують одну перевірку і один транспорт. */
const quick = document.querySelector("#quick");
const brief = document.querySelector(".brief");
const done = document.querySelector("#quiz-done");
const packageNames = { landing: "Лендинг", services: "Сайт послуг", shop: "Індивідуальний", unknown: "Потрібна консультація" };
const packageKey = new URLSearchParams(location.search).get("type");
const selectedPackage = Object.hasOwn(packageNames, packageKey) ? packageNames[packageKey] : "";

function contactProblem(form) {
  const { name, contact } = form.elements;
  if (!name.value.trim()) return [name, "Вкажіть, як до вас звертатися."];
  const city = form.elements.city;
  if (city && !city.value.trim()) return [city, "Вкажіть місто."];
  const value = contact.value.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
  const telegram = /^(?:@|https?:\/\/t\.me\/)[a-z0-9_]{5,32}\/?$/i;
  const phone = /^\+?[\d ().-]+$/;
  if (!email.test(value) && !telegram.test(value) && !(phone.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, "")))) {
    return [contact, "Введіть email, номер телефону або Telegram у форматі @username."];
  }
  return null;
}

/* Прямі контакти під помилкою: ті самі кнопки, що й на сторінці акції (zhyva-ideia.html) */
const directContacts = [
  ["viber", "viber://chat?number=%2B380971741358", "Viber", "+380 97 174 13 58", '<path d="M20 15a2 2 0 01-2 2H8l-4 4V6a2 2 0 012-2h12a2 2 0 012 2z"/>'],
  ["telegram", "https://t.me/avent_stydio", "Telegram", "@avent_stydio", '<path d="M21 4L3 11l6 2.5L18 7l-7 8.5 6 4.5z"/>'],
  ["phone", "tel:+380971741358", "Подзвонити", "+380 97 174 13 58", '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v3a3 3 0 01-3 3A15 15 0 013 6a3 3 0 013-3z"/>']
];
function showDirect(form) {
  if (form.querySelector(".direct")) return;
  const box = document.createElement("div");
  box.className = "direct";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Зв’язатися напряму");
  box.innerHTML = directContacts.map(([key, href, name, value, icon]) =>
    `<a href="${href}"${key === "telegram" ? ' target="_blank" rel="noopener"' : ""} data-direct="${key}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icon}</svg><span><b>${name}</b><small>${value}</small></span></a>`).join("");
  box.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link) track("lead_error_" + link.dataset.direct);
  });
  form.querySelector(".quiz-error").after(box);
}

async function sendLead(form, label, extra) {
  if (document.querySelector("form[aria-busy=true]") || form.elements._honey.value) return;
  const error = form.querySelector(".quiz-error");
  const problem = contactProblem(form);
  form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  if (problem) {
    error.textContent = problem[1];
    problem[0].setAttribute("aria-invalid", "true");
    problem[0].focus();
    return;
  }
  const previous = label.textContent;
  form.setAttribute("aria-busy", "true");
  const controls = [...document.querySelectorAll("#quick button, #quiz button")];
  const disabled = controls.map(control => control.disabled);
  controls.forEach(control => { control.disabled = true; });
  label.textContent = "Надсилаємо…";
  error.textContent = "";
  form.querySelector(".direct")?.remove();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(form.dataset.endpoint, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        "Ім’я": form.elements.name.value.trim(), "Контакт": form.elements.contact.value.trim(),
        "Коментар": form.elements.comment.value.trim(), ...extra,
        _subject: form.dataset.subject || "Запит на консультацію з портфоліо", _template: "table", _honey: ""
      })
    });
    const result = await response.json();
    if (!response.ok || ![true, "true"].includes(result.success) || /activat/i.test(result.message || "")) throw new Error("unconfirmed");
    quick.hidden = true;
    if (brief) brief.hidden = true;
    done.classList.remove("hidden");
    done.querySelector("[data-done-text]").textContent = "Заявку надіслано. Ми зв’яжемося з вами за вказаним контактом у робочий час (Пн–Пт, 10:00–19:00).";
    done.focus();
    track("lead_submit", { form: form.id });
  } catch {
    error.textContent = "Не вдалося підтвердити надсилання. Напишіть або подзвоніть нам напряму:";
    showDirect(form);
  } finally {
    clearTimeout(timer);
    form.removeAttribute("aria-busy");
    controls.forEach((control, i) => { control.disabled = disabled[i]; });
    label.textContent = previous;
  }
}
if (quick) {
  quick.querySelector("[type=submit]").disabled = false;
  if (selectedPackage) {
    const summary = document.createElement("p");
    summary.className = "quick-package";
    summary.textContent = "Обраний пакет — " + selectedPackage;
    quick.querySelector(".fields").before(summary);
  }
  quick.addEventListener("input", () => {
    quick.querySelector(".quiz-error").textContent = "";
    quick.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  });
  quick.addEventListener("submit", event => {
    event.preventDefault();
    const submit = quick.querySelector("[type=submit]");
    const extra = selectedPackage ? { "Тип сайту": selectedPackage } : {};
    /* Сторінка акції: назва акції та мітка ?from=instagram у листі */
    if (quick.dataset.promo) {
      extra[quick.dataset.promoKey || "Акція"] = quick.dataset.promo;
      if (quick.elements.city) extra["Місто"] = quick.elements.city.value.trim();
      const from = new URLSearchParams(location.search).get("from") || "";
      if (/^[a-z0-9_-]{1,32}$/i.test(from)) extra["Звідки"] = from;
      else if (quick.elements.city) {   /* сторінка для майстерень: без мітки беремо сайт, з якого прийшли */
        let host = ""; try { host = new URL(document.referrer).hostname; } catch {}
        extra["Звідки"] = host && host !== location.hostname ? host : "без мітки";
      }
    }
    sendLead(quick, submit, extra);
  });
}

/* Квіз */
const quiz = document.querySelector("#quiz");
if (quiz) {
  const steps = [...quiz.querySelectorAll("[data-step]")];
  const bars = [...quiz.querySelectorAll(".quiz-bars span")];
  const label = quiz.querySelector("[data-step-label]");
  const back = quiz.querySelector("[data-back]");
  const next = quiz.querySelector("[data-next]");
  const nextLabel = quiz.querySelector("[data-next-label]");
  const err = quiz.querySelector(".quiz-error");

  let i = 0;

  // Персональне посилання: ?type=landing | services | shop
  const pre = new URLSearchParams(location.search).get("type");
  if (pre) {
    const r = quiz.querySelector(`input[name="type"][value="${CSS.escape(pre)}"]`);
    if (r) r.checked = true;
  }

  function problem() {
    const s = steps[i];
    if (s.querySelector('input[type="radio"]') && !s.querySelector('input[type="radio"]:checked')) return "Оберіть один варіант.";
    if (s.querySelector('input[type="checkbox"]') && !s.querySelector('input[type="checkbox"]:checked')) return "Оберіть хоча б одну функцію.";
    for (const f of s.querySelectorAll("input[required]")) if (!f.value.trim()) return "Вкажіть ім’я та спосіб зв’язку.";
    return "";
  }
  /* Текст варіанта, який бачив відвідувач (без підпису <small> та іконки) */
  function optionLabel(input) {
    const span = input?.closest("label")?.querySelector("span");
    if (!span) return "";
    return [...span.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent).join(" ").trim();
  }
  function render() {
    steps.forEach((s, n) => s.classList.toggle("hidden", n !== i));
    bars.forEach((b, n) => b.classList.toggle("on", n <= i));
    label.textContent = `Питання ${i + 1} з ${steps.length}`;
    back.classList.toggle("hidden", i === 0);
    nextLabel.textContent = i === steps.length - 1 ? "Надіслати заявку" : "Далі";
    err.textContent = "";
  }
  /* «Далі» завжди активна: при натисканні без відповіді пояснюємо, чого бракує. */
  quiz.addEventListener("input", () => { err.textContent = ""; });
  quiz.addEventListener("change", () => { err.textContent = ""; });
  quiz.addEventListener("submit", event => { event.preventDefault(); next.click(); });
  back.addEventListener("click", () => { i--; render(); });

  next.addEventListener("click", async () => {
    const p = problem();
    if (p) { err.textContent = p; return; }
    if (i < steps.length - 1) { i++; render(); steps[i].querySelector("input")?.focus(); return; }

    await sendLead(quiz, nextLabel, {
      "Тип сайту": optionLabel(quiz.querySelector('input[name="type"]:checked')),
      "Функції": [...quiz.querySelectorAll('input[name="features"]:checked')].map(optionLabel).join(", "),
      "Запуск": optionLabel(quiz.querySelector('input[name="when"]:checked'))
    });
  });
  render();
}

document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* =========================================================
   Анімації: поява блоків під час прокрутки, лінія прогресу,
   легкий паралакс і «магнітні» кнопки.
   Без JavaScript або з prefers-reduced-motion усе видно одразу.
   ========================================================= */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  /* Лінія прогресу прокрутки */
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);

  if (reduce || !("IntersectionObserver" in window)) {
    const onScroll = () => root.style.setProperty("--sp", Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return;
  }
  root.classList.add("motion");

  /* Поява блоків: [селектор, тип]. Сусіди однієї групи з'являються по черзі. */
  const groups = [
    [".sec-head .eyebrow, .niche-copy .eyebrow, .studio-head .eyebrow, .faq-head .eyebrow, .contact-intro .eyebrow", "rv"],
    [".sec-title, .manifesto", "rv-title"],
    [".sec-head .sec-note, .niche-copy .lead, .niche-copy .actions, .niche-copy .small, .faq-head .muted, .contact-intro .lead", "rv"],
    [".case-plate", "rv-plate"],
    [".case-info, .niche-side, .niche-list li, .demo-steps li, .plan, .included .label, .included li, .extras",
     "rv"],
    [".steps li, .guarantees > div, .risk, .principles li, .studio-about, .studio-team h3, .team li, .studio-support, .stack", "rv"],
    [".faq-list details, .channels > div, .next-steps, .contact-forms > *, .footer-brand, .footer-cols > div", "rv"],
    [".case-sec, .facts > div, .stage, .mobile-stage, .cta-band .container > *, .next-grid article", "rv"]
  ];
  const seen = new Set();
  const items = [];
  for (const [sel, type] of groups) {
    for (const el of document.querySelectorAll(sel)) {
      if (seen.has(el) || el.closest(".hero, .case-hero, .menu-panel, .hidden")) continue;
      seen.add(el);
      el.classList.add("rv", type);
      items.push(el);
    }
  }
  /* затримка за порядком серед сусідів з анімацією */
  for (const el of items) {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("rv"));
    el.style.setProperty("--d", Math.min(sibs.indexOf(el), 6) * 90 + "ms");
  }
  /* Блок видно завжди. Ховаємо його лише в мить, коли він заходить на екран знизу, і одразу граємо появу.
     Блоки, які вже на екрані або проскочили швидкою прокруткою чи якорем, просто лишаються видимими. */
  const play = (els) => {
    els.forEach((el) => el.classList.add("pre"));
    void root.offsetWidth;
    els.forEach((el) => { el.classList.remove("pre"); el.classList.add("in"); });
    /* анімація не почалась за 1 секунду: показуємо текст одразу й далі не анімуємо */
    setTimeout(() => {
      const stuck = (el) => el.getAnimations && el.getAnimations({ subtree: true }).some((a) => !(a.currentTime > 0));
      if (els.some(stuck)) root.classList.add("still");
    }, 1000);
  };
  const io = new IntersectionObserver((entries) => {
    const fresh = [];
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      if (!root.classList.contains("still") && e.boundingClientRect.top > innerHeight * 0.7) fresh.push(e.target);
      else e.target.classList.add("in");
    }
    if (fresh.length) play(fresh);
  }, { rootMargin: "0px 0px 40px 0px" });
  const tops = items.map((el) => el.getBoundingClientRect().top);
  items.forEach((el, i) => (tops[i] < innerHeight ? el.classList.add("in") : io.observe(el)));

  /* Паралакс і лінія прогресу */
  const hero = document.querySelector(".hero");
  const heroLines = hero ? hero.querySelector(".hero-display") : null;
  const card = hero ? hero.querySelector(".price-index") : null;
  const footWord = document.querySelector(".footer-word");
  let lastY = scrollY;
  let ticking = false;
  const frame = () => {
    ticking = false;
    const y = scrollY;
    const max = Math.max(1, root.scrollHeight - innerHeight);
    root.style.setProperty("--sp", Math.min(1, y / max).toFixed(4));
    if (heroLines && y < innerHeight * 1.2) heroLines.style.setProperty("--hp", y.toFixed(1));
    if (footWord) {
      const r = footWord.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + 120)));
      footWord.style.setProperty("--fw", p.toFixed(3));
    }
    lastY = y;
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  frame();

  if (!finePointer) return;

  /* Картка цін у першому екрані трохи рухається за курсором */
  if (hero && card) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width - 0.5;
      const my = (e.clientY - r.top) / r.height - 0.5;
      card.style.translate = `${(mx * -18).toFixed(1)}px ${(my * -14).toFixed(1)}px`;
    });
    hero.addEventListener("pointerleave", () => { card.style.translate = ""; });
  }

  /* «Магнітні» головні кнопки */
  document.querySelectorAll(".hero .actions .btn, .niche .actions .btn, .cta-band .btn, .quick-foot .btn").forEach((btn) => {
    btn.classList.add("magnetic");
    btn.addEventListener("pointermove", (e) => {
      if (btn.disabled) return;
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      btn.style.translate = `${(x * 10).toFixed(1)}px ${(y * 8).toFixed(1)}px`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.translate = ""; });
  });
})();
