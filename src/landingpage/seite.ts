// Baut Unterseiten im Design der Landingpage (src/landingpage/index.html):
// Head, Kopfzeile, Kontakt-Block und Footer werden von dort übernommen, der
// Inhalt der Seite kommt als HTML-Fragment dazwischen.
import { navDropdown, navMobil, modulKarten } from './module';

interface Meta {
  title: string;
  description: string;
  // Pfad der Seite, z. B. "/preise/" – daraus werden canonical und og:url.
  pfad: string;
}

const URL_BASIS = 'https://ctkhub.de';

// Schmale Leiste über dem Header: Wechsel zwischen Business Hub und der
// Zeiterfassungs-Landingpage (auf allen Seiten gleich, aktiver Bereich markiert).
export function produktleiste(aktiv: 'hub' | 'zeit'): string {
  const tab = (id: 'hub' | 'zeit', href: string, text: string) =>
    `<a class="pl-tab pl-${id}" href="${href}"${aktiv === id ? ' aria-current="page"' : ''}>${text}</a>`;
  return `<div class="pl">
    <div class="pl-in">
      <nav class="pl-tabs" aria-label="Bereich wechseln">
        ${tab('hub', '/', 'CTK Business Hub')}
        ${tab('zeit', '/zeiterfassung/', 'Zeiterfassung<span class="pl-solo">auch einzeln</span>')}
      </nav>
      <a class="pl-tel" href="tel:+49846364230"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg><span>Fragen? </span>+49 (8463) 64 23-0</a>
    </div>
  </div>`;
}

// Kopfzeile für alle Seiten – identischer Aufbau, nur Links und Akzent je Bereich.
// Desktop: Logo | Links mittig | Demo-Button. Ab Tablet (≤ 1024 px) Burger-Menü,
// der Demo-Button wandert erst bei wenig Platz (≤ 560 px) mit ins Menü.
const DEMO = 'https://outlook.office.com/book/TerminbuchungBeratungsgesprch@ctk-gmbh.de/';
const PFEIL = '<svg class="lu" data-a="nudge" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>';

export function kopfzeile(bereich: 'hub' | 'zeit'): string {
  const links: [string, string][] = bereich === 'hub'
    ? [['#apps', 'Einblick'], ['#integrationen', 'Integrationen'], ['/preise/', 'Preise']]
    : [['#pflicht', 'Gesetzliche Pflicht'], ['#funktionen', 'Funktionen'], ['#preis', 'Preis']];
  const logoHref = bereich === 'hub' ? '#' : '/zeiterfassung/';
  const logoLabel = bereich === 'hub' ? 'CTK Business Hub – Startseite' : 'Zeiterfassung im CTK Business Hub – zum Seitenanfang';
  return `<header class="hd hd-${bereich}">
    <div class="hd-in">
      <a class="hd-logo" href="${logoHref}" aria-label="${logoLabel}"><img src="/assets/CTK-Business-Hub_light.svg" width="481" height="124" alt="CTK Business Hub"></a>
      <nav class="nav-links hd-nav" aria-label="Hauptnavigation">
        ${bereich === 'hub' ? navDropdown() : ''}
        ${links.map(([h, t]) => `<a class="hd-link" href="${h}">${t}</a>`).join('\n        ')}
      </nav>
      <div class="hd-r">
        <a class="btn hd-cta header-cta" href="${DEMO}" target="_blank" rel="noopener noreferrer">Demo vereinbaren${PFEIL}</a>
        <button class="burger" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span></span></button>
      </div>
    </div>
    <nav id="mobile-menu" class="mobile-menu" aria-label="Hauptmenü">
      ${bereich === 'hub' ? navMobil() : ''}
      ${links.map(([h, t]) => `<a href="${h}" class="mm-link">${t}</a>`).join('\n      ')}
      <div class="mm-cta"><a class="btn hd-cta" href="${DEMO}" target="_blank" rel="noopener noreferrer">Demo vereinbaren${PFEIL}</a></div>
    </nav>
    <script>
    (function () {
      var btn = document.querySelector('.burger'), menu = document.getElementById('mobile-menu');
      if (!btn || !menu) return;
      function set(open) {
        menu.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      }
      btn.addEventListener('click', function () { set(!menu.classList.contains('is-open')); });
      menu.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && !a.closest('summary')) set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
      window.matchMedia('(min-width: 1025px)').addEventListener('change', function () { set(false); });
    })();
    (function () {
      var dd = document.querySelector('.nav-dd'); if (!dd) return;
      var b = dd.querySelector('.nav-dd-btn');
      function set(open) { dd.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      b.addEventListener('click', function () { set(!dd.classList.contains('is-open')); });
      document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dd.classList.contains('is-open')) { set(false); b.focus(); } });
      dd.addEventListener('focusout', function (e) { if (!dd.contains(e.relatedTarget)) set(false); });
    })();
    </script>
  </header>`;
}

// Setzt die aus src/landingpage/module.ts erzeugten Bausteine an den
// Platzhaltern der Landingpage ein (Header-Dropdown, mobiles Menü, Modulkarten).
export function mitModulen(html: string): string {
  return html
    .replace('<!--@produktleiste-->', produktleiste('hub'))
    .replace('<!--@kopfzeile-->', kopfzeile('hub'))
    .replace('<!--@module-karten-->', modulKarten());
}

// Head der Landingpage (Schrift, Styles, Animationen) mit eigenen Meta-Angaben.
function kopf(landingpage: string, meta: Meta): string {
  let head = landingpage
    .slice(0, landingpage.indexOf('</head>'))
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${meta.description}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${meta.title}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${meta.description}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${URL_BASIS}${meta.pfad}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${URL_BASIS}${meta.pfad}">`);
  return head;
}

export function baueSeite(landingpage: string, sektion: string, meta: Meta): string {
  landingpage = mitModulen(landingpage);
  const teil = (von: string, bis: string) => {
    const a = landingpage.indexOf(von);
    return landingpage.slice(a, landingpage.indexOf(bis, a) + bis.length);
  };

  // Links auf Abschnitte der Startseite zeigen von hier aus auf "/#...".
  const aufStartseite = (html: string) =>
    html
      .replace(/href="#"/g, 'href="/"')
      .replace(/href="#(?!kontakt)/g, 'href="/#')
      .replace(/src="assets\//g, 'src="/assets/');

  const header = produktleiste('hub') + '\n' + aufStartseite(teil('<header', '</header>'));
  const kontaktUndFooter = aufStartseite(
    landingpage.slice(
      landingpage.indexOf('  <!-- ── FINAL CTA'),
      landingpage.indexOf('</footer>') + '</footer>'.length
    )
  );

  return `${kopf(landingpage, meta)}</head>
<body>
<div lang="de" style="width: 100%;">
${header}
${sektion}
${kontaktUndFooter}
</div>
</body>
</html>`;
}

// Eigenständige Seite (z. B. Landingpage Zeiterfassung): nur der Head kommt
// von der Landingpage, Kopfzeile, Inhalt und Footer bringt die Seite selbst mit.
export function baueEigeneSeite(landingpage: string, body: string, meta: Meta): string {
  return `${kopf(landingpage, meta)}</head>
<body>
${body}
</body>
</html>`;
}
