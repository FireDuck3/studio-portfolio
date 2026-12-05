// Генерує сторінки демо-концепцій у папці /cases з даних нижче.
// Додати нову концепцію: допишіть об'єкт у CASES, покладіть скріншоти в assets/shots/
// (<slug>-desktop.webp і <slug>-mobile.webp) і запустіть:  node tools/build-cases.mjs
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(ROOT, "site.config.json"), "utf8"));
const SITE = new URL(config.siteUrl).origin;
const V = "16"; // версія CSS/JS — збільшуйте після змін, щоб скинути кеш

const CASES = [
  {
    slug: "barber",
    benefit: "Відвідувач сам знаходить ціну, обирає послугу, майстра та час. Після підключення запису адміністратор зможе отримувати ці дані в одному повідомленні.",
    walkthrough: "Вибір послуги, майстра й часу",
    title: "Barber Concept",
    name: "Barber Concept",
    word: "barber",
    tint: "#1a1612",
    wordColor: "#c8a165",
    kind: "Лендинг з онлайн-записом",
    niche: "Барбершоп",
    quizType: "services", // онлайн-запис входить у пакет «Сайт послуг»
    lead: "Приклад преміального сайту для барбершопу, де клієнт за хвилину бачить послуги й ціни, обирає майстра та записується на зручний час.",
    task: "Створити сайт, який передає преміальний рівень закладу й прибирає зайві дзвінки: клієнт має сам дізнатися ціну, обрати майстра і записатися — з телефону, за кілька дотиків.",
    solution: "Темний стриманий дизайн із золотим акцентом і атмосферними фото, прайс у два стовпці, картки майстрів і запис у 4 кроки: послуга → майстер → дата і час → контакти. Зайняті та минулі слоти недоступні для вибору, щоб клієнт не натрапив на помилку.",
    features: [
      ["Прайс послуг з тривалістю", "works"],
      ["Картки майстрів", "works"],
      ["Покроковий запис з вибором майстра і часу", "works"],
      ["Блокування зайнятих і минулих слотів", "works"],
      ["Перевірка імені та телефону", "works"],
      ["Відправка запису в CRM / Telegram адміністратора", "demo"],
      ["SMS-нагадування клієнту", "demo"],
    ],
    process: [
      ["Прототип", "Структура: оффер → прайс → майстри → запис → контакти."],
      ["Дизайн", "Темна палітра, класична шрифтова пара, акцентний колір для дій."],
      ["Розробка", "Адаптивна верстка, логіка запису без перезавантаження сторінки."],
      ["Перевірка", "Тест на телефонах і ПК, клавіатурна навігація, валідація форм."],
    ],
    stack: "HTML, CSS, JavaScript",
    time: "7 робочих днів",
    fits: "Барбершопи, салони краси, тату-студії",
  },
  {
    slug: "coffee",
    benefit: "Гість формує кошик до приходу в заклад. Після підключення приймання замовлень бариста зможе планувати видачу за вибраним часом.",
    walkthrough: "Вибір напою та зміна кількості в кошику",
    title: "Coffee Point",
    name: "Coffee Point",
    word: "coffee",
    tint: "#e9dac6",
    wordColor: "#6a3d20",
    kind: "Лендинг з меню та передзамовленням",
    niche: "Кав’ярня",
    quizType: "services", // меню-каталог і передзамовлення входять у пакет «Сайт послуг»
    lead: "Сайт кав’ярні, де гість переглядає меню, збирає замовлення й обирає час, коли забере напій без черги.",
    task: "Показати меню так, щоб його було зручно гортати з телефону, і дати можливість зробити замовлення «з собою» заздалегідь — щоб зменшити черги в години пік.",
    solution: "Теплий світлий дизайн, меню з фото та фільтрами категорій, кошик зі зміною кількості та вибором часу видачі (крок 15 хвилин, з урахуванням графіка роботи). На мобільному кошик доступний з плаваючої кнопки.",
    features: [
      ["Меню з фото та фільтрами категорій", "works"],
      ["Кошик: додавання, зміна кількості, підсумок", "works"],
      ["Вибір часу видачі з урахуванням графіка", "works"],
      ["Підтвердження з номером замовлення", "works"],
      ["Надходження замовлення бариста (Telegram / планшет)", "demo"],
      ["Онлайн-оплата", "demo"],
    ],
    process: [
      ["Прототип", "Меню і кошик на одному екрані — щоб не загубити замовлення."],
      ["Дизайн", "Теплі кавові відтінки, великі кнопки під палець."],
      ["Розробка", "Фільтри, кошик і слоти часу на чистому JavaScript."],
      ["Перевірка", "Сценарій «замовити за 30 секунд» на смартфоні."],
    ],
    stack: "HTML, CSS, JavaScript",
    time: "7–10 робочих днів",
    fits: "Кав’ярні, пекарні, кондитерські",
  },
  {
    slug: "dental",
    benefit: "Пацієнт приходить до розмови з орієнтиром вартості й переліком потрібних процедур. Адміністратор може почати з уточнення запиту.",
    walkthrough: "Розрахунок суми за вибраними процедурами",
    title: "Smile Clinic",
    name: "Smile Clinic",
    word: "smile",
    tint: "#cde6e5",
    wordColor: "#0e8a8c",
    kind: "Сайт послуг з калькулятором і записом",
    niche: "Стоматологія",
    quizType: "services",
    lead: "Сайт стоматології, що знімає головні страхи пацієнта: біль, невідому ціну й невизначеність, до якого лікаря йти.",
    task: "Побудувати довіру до клініки ще до першого візиту: показати послуги з цінами «від», лікарів, дати оцінити бюджет і записатися на безкоштовну консультацію.",
    solution: "Світлий «медичний» дизайн, блок гарантій на першому екрані, калькулятор орієнтовної вартості з кількістю зубів і коротка форма запису з вибором напряму та бажаної дати.",
    features: [
      ["Каталог послуг із цінами «від»", "works"],
      ["Калькулятор орієнтовної вартості", "works"],
      ["Картки лікарів", "works"],
      ["Форма запису з перевіркою полів", "works"],
      ["Передача заявки в CRM клініки", "demo"],
      ["Онлайн-розклад лікарів", "demo"],
    ],
    process: [
      ["Прототип", "Перший екран відповідає на «чи буде боляче» і «скільки коштує»."],
      ["Дизайн", "Чиста палітра, багато повітря, акценти на діях."],
      ["Розробка", "Калькулятор і форма без перезавантаження, адаптивна сітка."],
      ["Перевірка", "Контраст, підписи полів, сценарій запису з телефону."],
    ],
    stack: "HTML, CSS, JavaScript",
    time: "2–3 тижні",
    fits: "Стоматології, медцентри, косметологія",
  },
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const icon = (id) => `<svg class="i" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;

function page(c, index) {
  const others = CASES.filter((x) => x.slug !== c.slug);
  const demo = `../demos/${c.slug}/index.html`;
  const contact = `../index.html?type=${c.quizType}#contact`;
  const num = String(index + 1).padStart(2, "0");
  const total = String(CASES.length).padStart(2, "0");
  return `<!doctype html>
<html lang="uk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(c.title)} — демо-концепція | AVENT Studio</title>
  <meta name="description" content="${esc(c.lead)}">
  <link rel="canonical" href="${SITE}/cases/${c.slug}.html">
  <meta property="og:title" content="${esc(c.title)} — демо-концепція AVENT Studio">
  <meta property="og:description" content="${esc(c.lead)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="uk_UA">
  <meta property="og:url" content="${SITE}/cases/${c.slug}.html">
  <meta property="og:image" content="${SITE}/assets/shots/${c.slug}-desktop.webp">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="../brand/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="../brand/favicon.ico"><link rel="apple-touch-icon" href="../brand/apple-touch-icon.png"><link rel="manifest" href="../brand/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&family=IBM+Plex+Mono:wght@400;500&display=swap">
  <link rel="stylesheet" href="../assets/styles.css?v=${V}">
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-out" viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></symbol>
</svg>
<a class="skip" href="#main">Перейти до змісту</a>

<header class="site-header" data-header>
  <div class="container header-inner">
    <a href="../index.html" class="brand" aria-label="AVENT Studio — на головну">
      <img class="brand-logo" src="../brand/logo-black.svg" alt="AVENT" width="112" height="30">
      <span class="brand-sub">Web<br>development</span>
    </a>
    <nav class="main-nav" aria-label="Основна навігація">
      <a href="../index.html#works">Роботи</a>
      <a href="../index.html#services">Послуги й ціни</a>
      <a href="../index.html#process">Процес</a>
      <a href="../index.html#studio">Студія</a>
      <a href="../index.html#faq">Питання</a>
    </nav>
    <div class="header-actions">
      <span class="header-phone"><!-- phone:start --><!-- phone:end --></span>
      <a href="${contact}" class="btn btn-sm header-cta" data-track="cta_case_header">Хочу такий сайт</a>
      <span class="menu-spacer" aria-hidden="true"></span>
    </div>
  </div>
</header>

<button class="menu-btn" aria-expanded="false" aria-controls="menu-panel" aria-label="Відкрити меню"><span></span></button>
<div class="menu-panel" id="menu-panel" aria-hidden="true">
  <nav aria-label="Головне меню">
    <ol>
      <li><a href="../index.html#works">Роботи</a></li>
      <li><a href="../index.html#services">Послуги й ціни</a></li>
      <li><a href="../index.html#process">Процес</a></li>
      <li><a href="../index.html#studio">Студія</a></li>
      <li><a href="../index.html#faq">Питання</a></li>
      <li><a href="../index.html#contact">Контакти</a></li>
    </ol>
  </nav>
  <div class="menu-contacts"><!-- phone:start --><!-- phone:end -->
    <div><small>Telegram</small><a data-channel="telegram" href="https://t.me/avent_stydio" target="_blank" rel="noopener">@avent_stydio</a></div>
    <div><small>Email</small><a data-channel="email" href="mailto:${esc(config.publicEmail)}">${esc(config.publicEmail)}</a></div>
    <div><small>Графік</small>Пн–Пт, 10:00–19:00</div>
  </div>
</div>

<main id="main">
  <section class="case-hero" aria-labelledby="case-title">
    <div class="container">
      <nav class="crumbs mono" aria-label="Навігаційний ланцюжок"><a href="../index.html">Головна</a><span aria-hidden="true">/</span><a href="../index.html#works">Роботи</a><span aria-hidden="true">/</span><span aria-current="page">${esc(c.name)}</span></nav>
      <div class="case-hero-grid">
        <div class="case-hero-title">
          <p class="case-num mono">${num} / ${total} · <span class="tag-demo">Демо-концепція</span></p>
          <h1 id="case-title" class="hero-title">${esc(c.name)}</h1>
          <p class="case-niche">${esc(c.niche)} · ${esc(c.kind.toLowerCase())}</p>
        </div>
        <div class="case-hero-side">
          <p class="lead">${esc(c.lead)}</p>
          <div class="actions">
            <a href="${demo}" target="_blank" rel="noopener" class="btn" data-track="demo_open">Відкрити демо ${icon("i-out")}</a>
            <a href="${contact}" class="btn btn-line" data-track="cta_case_hero">Хочу схожий сайт</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="container">
    <div class="stage" style="--tint:${c.tint};--word:${c.wordColor}" role="group" aria-label="Інтерактивне прев’ю демо-концепції">
      <span class="plate-word" aria-hidden="true">${esc(c.word)}</span>
      <div class="browser">
        <div class="browser-bar"><i></i><i></i><i></i><span>${c.slug}.demo — інтерактивне прев’ю, можна гортати й натискати</span></div>
        <div class="frame"><iframe src="${demo}" width="1280" height="720" loading="lazy" title="Демо-концепція ${esc(c.title)}"></iframe></div>
      </div>
    </div>

    <dl class="facts">
      <div><dt>Тип</dt><dd>${esc(c.kind)}</dd></div>
      <div><dt>Статус</dt><dd>Демо-концепція студії, не замовлення клієнта</dd></div>
      <div><dt>Строк для реального проєкту</dt><dd>${esc(c.time)}</dd></div>
      <div><dt>Підійде для</dt><dd>${esc(c.fits)}</dd></div>
    </dl>

    <section class="case-sec" aria-labelledby="sec-task">
      <header><span class="mono">01</span><h2 id="sec-task">Завдання</h2></header>
      <div class="body"><p>${esc(c.task)}</p></div>
    </section>

    <section class="case-sec" aria-labelledby="sec-solution">
      <header><span class="mono">02</span><h2 id="sec-solution">Рішення</h2></header>
      <div class="body"><p>${esc(c.solution)}</p>
        <figure class="walkthrough"><video controls playsinline preload="none" poster="../assets/shots/${c.slug}-desktop.webp" aria-label="${esc(c.walkthrough)}"><source src="../assets/video/${c.slug}.webm" type="video/webm"></video><figcaption>Запис із демо-концепції · ${esc(c.walkthrough)}</figcaption></figure></div>
    </section>

    <section class="case-sec" aria-labelledby="sec-features">
      <header><span class="mono">03</span><h2 id="sec-features">Функції</h2></header>
      <div class="body">
        <p class="case-note">Чесно позначаємо, що працює в демо, а що підключається в реальному проєкті.</p>
        <ul class="feature-list">
${c.features.map(([f, s]) => `          <li><span>${esc(f)}</span><span class="status ${s}">${s === "works" ? "працює в демо" : "у реальному проєкті"}</span></li>`).join("\n")}
        </ul>
      </div>
    </section>

    <section class="case-sec" aria-labelledby="sec-mobile">
      <header><span class="mono">04</span><h2 id="sec-mobile">Мобільна версія</h2></header>
      <div class="body">
        <div class="mobile-stage" style="--tint:${c.tint}">
          <div class="phone-s"><img src="../assets/shots/${c.slug}-mobile.webp" alt="${esc(c.title)} на смартфоні: перший екран мобільної версії" width="585" height="1185" loading="lazy" decoding="async"></div>
          <div class="phone-s live"><iframe src="${demo}" width="390" height="760" loading="lazy" title="Мобільна версія ${esc(c.title)} — інтерактивна"></iframe></div>
        </div>
        <p class="mobile-note">Жива мобільна версія — її можна прокручувати й натискати.</p>
      </div>
    </section>

    <section class="case-sec" aria-labelledby="sec-process">
      <header><span class="mono">05</span><h2 id="sec-process">Процес</h2></header>
      <div class="body">
        <div class="process-grid">
${c.process.map(([t, d], k) => `          <div><small>0${k + 1}</small><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join("\n")}
        </div>
        <p class="note">Технології: ${esc(c.stack)}.</p>
      </div>
    </section>

    <section class="case-sec" aria-labelledby="sec-result">
      <header><span class="mono">06</span><h2 id="sec-result">Очікуваний ефект</h2></header>
      <div class="body"><p class="result-note">${esc(c.benefit)}</p><p class="note">Демонстраційна концепція. Комерційні результати не вимірювалися.</p></div>
    </section>
  </div>

  <section class="cta-band" aria-labelledby="cta-title">
    <div class="container">
      <div>
        <p class="eyebrow"><span>→</span>Потрібен схожий сайт?</p>
        <h2 id="cta-title" class="sec-title">Покажемо, як він виглядатиме для вашої компанії</h2>
        <p>Розкажемо, скільки це коштуватиме саме для вас, — безкоштовно та без зобов’язань.</p>
      </div>
      <a href="${contact}" class="btn btn-light" data-track="cta_case_band">Обговорити проєкт ${icon("i-arrow")}</a>
    </div>
  </section>

  <section aria-labelledby="next-title">
    <div class="container">
      <header class="sec-head">
        <p class="eyebrow"><span>→</span>Ще концепції</p>
        <h2 id="next-title" class="sec-title">Інші демо-концепції</h2>
      </header>
      <div class="next-grid">
${others.map((o) => `        <article>
          <a href="${o.slug}.html" class="case-plate" style="--tint:${o.tint};--word:${o.wordColor}" aria-label="${esc(o.title)} — опис демо-концепції"><span class="plate-word" aria-hidden="true">${esc(o.word)}</span><span class="plate-desktop"><img src="../assets/shots/${o.slug}-desktop.webp" alt="${esc(o.title)} на комп’ютері: перший екран" width="1440" height="870" loading="lazy" decoding="async"></span><span class="plate-phone"><img src="../assets/shots/${o.slug}-mobile.webp" alt="${esc(o.title)} на смартфоні: перший екран" width="585" height="1185" loading="lazy" decoding="async"></span></a>
          <div class="next-meta"><h3><a href="${o.slug}.html">${esc(o.name)}</a></h3><span>${esc(o.niche)} · <span class="tag-demo">Демо</span></span></div>
        </article>`).join("\n")}
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <img src="../brand/logo-white.svg" alt="AVENT Studio" width="420" height="113" loading="lazy">
        <p>Створюємо сайти. Розвиваємо бізнес.</p>
      </div>
      <div class="footer-cols">
        <div><h4 class="mono">Зв’язок</h4><ul><li><a data-channel="telegram" href="https://t.me/avent_stydio" target="_blank" rel="noopener">Telegram: @avent_stydio</a></li><li><a data-channel="email" href="mailto:${esc(config.publicEmail)}">${esc(config.publicEmail)}</a></li><li>Пн–Пт, 10:00–19:00</li></ul></div>
        <div><h4 class="mono">Демо-концепції</h4><ul>${CASES.map((x) => `<li><a href="${x.slug}.html">${esc(x.title)}</a></li>`).join("")}</ul></div>
        <div><h4 class="mono">Сайт</h4><ul><li><a href="../index.html#works">Роботи</a></li><li><a href="../index.html#services">Послуги й ціни</a></li><li><a href="../index.html#process">Процес</a></li><li><a href="../index.html#terms">Умови</a></li><li><a href="../index.html#faq">Питання</a></li></ul></div>
      </div>
    </div>
    <div class="footer-word" aria-hidden="true"><img src="../brand/logo-white.svg" alt="" width="420" height="113" loading="lazy"></div>
    <div class="footer-bottom mono">
      <span>© <span data-year></span> AVENT Studio · Вінниця</span>
      <span><!-- contact-details:start --><!-- contact-details:end --></span>
    </div>
  </div>
</footer>

<div class="m-cta" data-mcta><a class="btn btn-block" href="${contact}" data-track="cta_case_mobile_bar">Хочу такий сайт ${icon("i-arrow")}</a></div>

<script src="../assets/main.js?v=${V}" defer></script>
</body>
</html>
`;
}

function applySettings(html) {
  const email = 'mailto:' + config.publicEmail;
  const telegram = 'https://t.me/' + config.telegram;
  const channels = { email, telegram, contract: config.contractUrl || email + '?subject=' + encodeURIComponent('Зразок договору') };
  const details = [];
  if (config.phone) details.push('<a href="tel:' + esc(config.phone.replace(/[^+\d]/g, '')) + '">' + esc(config.phone) + '</a>');
  if (config.legalDetails) details.push(esc(config.legalDetails));
  const policy = config.privacyUrl ? '<a href="' + esc(config.privacyUrl) + '">Політика конфіденційності</a>' : '';
  if (policy) details.push(policy);
  return html
    .replace(/<!-- phone:start -->[\s\S]*?<!-- phone:end -->/g, '<!-- phone:start -->' + (config.phone ? details[0] : '') + '<!-- phone:end -->')
    .replace(/(<script type="application\/ld\+json" id="studio-schema">).*?(<\/script>)/g, (_, start, end) => start + JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:config.brand,url:SITE,telephone:config.phone,email:config.publicEmail,logo:SITE+"/brand/logo-black.svg",sameAs:[telegram]}) + end)
    .replace(/data-channel="(email|telegram|contract)" href="[^"]*"([^>]*)>([^<]*)<\/a>/g, (_, channel, attrs, label) => {
      if (channel === 'email' && label.includes('@')) label = esc(config.publicEmail);
      if (channel === 'telegram' && label.includes('@')) label = label.replace(/@[\w]+/, '@' + esc(config.telegram));
      return 'data-channel="' + channel + '" href="' + esc(channels[channel]) + '"' + attrs + '>' + label + '</a>';
    })
    .replace(/<!-- contact-details:start -->[\s\S]*?<!-- contact-details:end -->/g, '<!-- contact-details:start -->' + details.join(' · ') + '<!-- contact-details:end -->')
    .replace(/<span data-policy>[\s\S]*?<\/span>/g, '<span data-policy>' + policy + '</span>')
    .replace(/id="(quick|quiz)"(?: data-endpoint="[^"]*")?/g, (_, id) => 'id="' + id + '" data-endpoint="' + esc(config.leadEndpoint) + '"');
}

const homePath = join(ROOT, 'index.html');
const home = applySettings(readFileSync(homePath, 'utf8'))
  .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")https?:\/\/[^/"]+/g, '$1' + SITE)
  .replace(/(<meta property="og:image" content=")https?:\/\/[^/"]+/g, '$1' + SITE);
writeFileSync(homePath, home);
writeFileSync(join(ROOT, 'robots.txt'), 'User-agent: *\nDisallow: /demos/\nSitemap: ' + SITE + '/sitemap.xml\n');


mkdirSync(join(ROOT, "cases"), { recursive: true });
CASES.forEach((c, i) => writeFileSync(join(ROOT, "cases", `${c.slug}.html`), applySettings(page(c, i))));

// sitemap.xml
const urls = ["/", ...CASES.map((c) => `/cases/${c.slug}.html`)];
writeFileSync(
  join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
console.log(`Згенеровано ${CASES.length} сторінки демо-концепцій + sitemap.xml`);
