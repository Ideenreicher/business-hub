// Module des CTK Business Hub: Daten und Bausteine für
//  - das Dropdown "Module" im Header (Desktop + mobiles Menü),
//  - die Modulkarten auf der Startseite,
//  - die Modulunterseiten unter /module/<slug>/.
// Texte stammen aus den bisherigen Inhalten der Startseite und der Preisseite.
// Preise laut Preisseite (src/landingpage/preise-sektion.html).

const DEMO = 'https://outlook.office.com/book/TerminbuchungBeratungsgesprch@ctk-gmbh.de/';

// ── Icons (Lucide) ────────────────────────────────────────────────────────
const ICONS: Record<string, string> = {
  clock: '<circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path>',
  ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line>',
  cog: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path><circle cx="12" cy="12" r="3"></circle>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle>',
  receipt: '<path d="M15.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0"></path><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"></path><path d="M8 12h5"></path>',
  login: '<path d="m10 17 5-5-5-5"></path><path d="M15 12H3"></path><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>',
  calendar: '<path d="M8 2v3"></path><path d="M16 2v3"></path><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="m9 15 2 2 4-4"></path>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path>',
  check: '<path d="M20 6 9 17l-5-5"></path>',
  message: '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path><path d="M7 11h10"></path><path d="M7 15h6"></path><path d="M7 7h8"></path>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
  list: '<path d="M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13"></path>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>',
  repeat: '<path d="m17 2 4 4-4 4"></path><path d="M3 11v-1a4 4 0 0 1 4-4h14"></path><path d="m7 22-4-4 4-4"></path><path d="M21 13v1a4 4 0 0 1-4 4H3"></path>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>',
  arrow: '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>',
  chevron: '<path d="m6 9 6 6 6-6"></path>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>',
};

export function icon(name: string, size = 20, anim = 'pop', extra = ''): string {
  return `<svg class="lu" data-a="${anim}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${ICONS[name] ?? ''}</svg>`;
}

// ── Daten ─────────────────────────────────────────────────────────────────
interface Farbe { m: string; soft: string; line: string; hover: string; }
const ton = (h: number): Farbe => ({
  m: `oklch(0.52 0.13 ${h})`,
  soft: `oklch(0.955 0.038 ${h})`,
  line: `oklch(0.91 0.032 ${h})`,
  hover: `oklch(0.80 0.10 ${h})`,
});

export interface Modul {
  slug: string;
  name: string;
  icon: string;
  anim: string;
  farbe: Farbe;
  kurz: string;            // Satz für Karte und Dropdown
  badge?: string;          // kleine Plakette auf der Karte
  titel: string;           // H1 der Unterseite
  lead: string;
  preis: string;
  preisHinweis?: string;
  features: { icon: string; titel: string; text: string }[];
  bild?: { src: string; alt: string; url: string; w: number; h: number };
  illu?: { titel: string; url: string; zeilen: { titel: string; sub: string; status: string; ok?: boolean }[] };
  block?: 'arbeitszeit' | 'ticketing' | 'organisation' | 'geraete' | 'abrechnung';
  verwandt: string[];
  seo: { title: string; description: string };
}

export const MODULE: Modul[] = [
  {
    slug: 'zeiterfassung',
    name: 'Zeiterfassung',
    icon: 'clock', anim: 'tick',
    farbe: ton(220),
    kurz: 'Kommen & Gehen, Arbeitszeitkonto, Urlaub und Krankmeldung.',
    badge: 'Auch einzeln buchbar',
    titel: 'Arbeitszeiten digital erfassen – überall und nachvollziehbar',
    lead: 'Buchungen entstehen dort, wo gerade gearbeitet wird – am Terminal, im Browser oder per App. Das Arbeitszeitkonto ist jederzeit einsehbar, Urlaubs- und Krankmeldungen sind nachvollziehbar dokumentiert.',
    preis: '2,50 € je Zeiterfassungsuser / Monat',
    preisHinweis: 'Im Business Hub zubuchbar – oder einzeln, ohne Grundlizenz.',
    features: [
      { icon: 'login', titel: 'Erfassung, ortsunabhängig', text: 'Kommen- und Gehen-Buchungen im Büro, im Homeoffice oder beim Kunden – jede Buchung landet im selben Konto.' },
      { icon: 'calendar', titel: 'Urlaub & Krankmeldung', text: 'Anträge digital stellen, genehmigen und dokumentieren – ohne Papierformulare und ohne Mail-Ping-Pong.' },
      { icon: 'users', titel: 'Ab- und Anwesenheit', text: 'Die Übersicht zeigt, wer heute da ist – und wer im Urlaub oder krankgemeldet ist.' },
      { icon: 'clock', titel: 'Arbeitszeitkonto', text: 'Mitarbeiter sehen ihr Konto jederzeit selbst. Soll, Ist und Überstunden sind transparent.' },
      { icon: 'chart', titel: 'Auswertungen', text: 'Geleistete Stunden auswerten – als Grundlage für Planung und Lohnabrechnung.' },
      { icon: 'check', titel: 'Genehmigungen', text: 'Anträge landen direkt bei der zuständigen Teamleitung – entschieden wird mit einem Klick.' },
    ],
    bild: { src: '/assets/auswertung-zeiten.webp', alt: 'Auswertung der Anwesenheit als Journal mit Soll-, Ist- und Überstundenspalte, davor die Detailansicht der gewerteten Zeiten eines Tages.', url: 'app.ctkhub.de/anwesenheit', w: 1400, h: 1191 },
    block: 'arbeitszeit',
    verwandt: ['ticketing', 'abrechnung'],
    seo: {
      title: 'Modul Zeiterfassung – CTK Business Hub',
      description: 'Digitale Zeiterfassung im CTK Business Hub: Kommen und Gehen per Browser, App oder Terminal, Arbeitszeitkonto, Urlaub, Krankmeldung und Auswertungen.',
    },
  },
  {
    slug: 'ticketing',
    name: 'Ticketing',
    icon: 'ticket', anim: 'pop',
    farbe: { m: '#0d58b3', soft: '#eff8ff', line: '#dcf0ff', hover: '#8bc8fa' },
    kurz: 'Support-Vorgänge mit Verlauf, Status und Tätigkeitsbuchung.',
    badge: 'In der Grundlizenz',
    titel: 'Jedes Anliegen im Griff – vom Eingang bis zur Abrechnung',
    lead: 'Jedes Anliegen bekommt einen Vorgang mit Verlauf, Zuständigkeit und Status. Rückfragen, Dateien und gebuchte Tätigkeiten hängen direkt am Ticket – statt verstreut in Postfächern.',
    preis: 'In der Grundlizenz enthalten',
    preisHinweis: 'Grundlizenz ab 15,00 € je User / Monat zzgl. MwSt.',
    features: [
      { icon: 'inbox', titel: 'Tickets anlegen & zuweisen', text: 'Anliegen erfassen, priorisieren und der richtigen Person zuweisen – mit Ticketart, Ticketgruppe und Eingangsart.' },
      { icon: 'list', titel: 'Verlauf & Status', text: 'Der zeitliche Verlauf zeigt jeden Schritt des Vorgangs. Der Status ist für alle Beteiligten sichtbar – auch für den Kunden.' },
      { icon: 'message', titel: 'Kommunikation am Ticket', text: 'Rückfragen, Antworten und Dateien hängen am Vorgang statt verstreut in Postfächern.' },
      { icon: 'clock', titel: 'Tätigkeiten buchen', text: 'Geleistete Arbeit wird direkt auf das Ticket gebucht – mit Abrechnungsart als Grundlage für die Abrechnung.' },
      { icon: 'check', titel: 'Aufgaben aus Tickets', text: 'To-dos entstehen direkt aus dem Vorgang, mit Verantwortlichkeit und Frist – lizenzfrei nutzbar.' },
      { icon: 'login', titel: 'Mit Kundenportal', text: 'Mit dem Modul Kundenportal prüfen Ihre Kunden den Stand ihrer Tickets selbst.' },
    ],
    bild: { src: '/assets/ticket-verlauf.webp', alt: 'Ticketansicht im CTK Business Hub: Kopfdaten mit Kunde, Status und Abrechnungsart, darunter der zeitliche Verlauf des Vorgangs mit angenommenem Ticket und erfasster Tätigkeit.', url: 'app.ctkhub.de/ticket', w: 1400, h: 761 },
    block: 'ticketing',
    verwandt: ['kundenportal', 'abrechnung'],
    seo: {
      title: 'Modul Ticketing – CTK Business Hub',
      description: 'Ticketing im CTK Business Hub: Support-Vorgänge mit Verlauf, Status, Kommunikation am Ticket und Tätigkeitsbuchung – in der Grundlizenz enthalten.',
    },
  },
  {
    slug: 'inventar',
    name: 'Inventar',
    icon: 'monitor', anim: 'pop',
    farbe: ton(195),
    kurz: 'Geräte, Seriennummern und Gerätestatus im Überblick.',
    titel: 'Alle Geräte im Blick – mit Seriennummer, Status und Zuordnung',
    lead: 'Notebooks, PCs und Smartphones mit Seriennummer, Status und Zuordnung an einer Stelle – auffindbar, wenn es darauf ankommt.',
    preis: '20,00 € pro Monat',
    preisHinweis: 'Feste Pauschale je Unternehmen – unabhängig von der Benutzerzahl.',
    features: [
      { icon: 'monitor', titel: 'Geräteübersicht', text: 'Alle zugewiesenen Geräte auf einen Blick: Notebook, PC, Smartphone – mit Status und Zuordnung.' },
      { icon: 'tag', titel: 'Seriennummern & Inventardaten', text: 'Inventardaten und Seriennummern gepflegt an einer Stelle statt in verstreuten Listen.' },
      { icon: 'link', titel: 'Verknüpft mit Wartungen', text: 'Geräte hängen an Wartungsplänen, Tickets und To-dos – Zusammenhänge sind sichtbar, ohne zu suchen.' },
      { icon: 'eye', titel: 'Für Kunden einsehbar', text: 'Über das Kundenportal sehen externe Nutzer ihre Geräte und Serviceverträge selbst ein.' },
    ],
    illu: {
      titel: 'Inventar · Geräte', url: 'app.ctkhub.de/inventar',
      zeilen: [
        { titel: 'Notebook · SN 4471-A', sub: 'Zugeordnet: Vertrieb', status: 'Im Einsatz', ok: true },
        { titel: 'PC · SN 2093-K', sub: 'Zugeordnet: Werkstatt', status: 'Im Einsatz', ok: true },
        { titel: 'Smartphone · SN 8820-C', sub: 'Zugeordnet: Service', status: 'Im Einsatz', ok: true },
        { titel: 'Notebook · SN 3315-B', sub: 'Nicht zugeordnet', status: 'Verfügbar' },
      ],
    },
    block: 'geraete',
    verwandt: ['wartungen', 'kundenportal'],
    seo: {
      title: 'Modul Inventar – CTK Business Hub',
      description: 'Inventarverwaltung im CTK Business Hub: Geräte, Seriennummern, Status und Zuordnung im Überblick – verknüpft mit Wartungen und Tickets.',
    },
  },
  {
    slug: 'wartungen',
    name: 'Wartungen',
    icon: 'cog', anim: 'spin',
    farbe: ton(165),
    kurz: 'Wiederkehrende Aufgaben und Serviceverträge planen und verknüpfen.',
    titel: 'Wartungen planen, statt an sie zu denken',
    lead: 'Wiederkehrende Aufgaben und Serviceverträge zentral verwalten. Steht eine Wartung an oder läuft ein Vertrag aus, entsteht daraus eine Aufgabe – und keine Erinnerung in irgendeinem Kalender.',
    preis: '20,00 € pro Monat',
    preisHinweis: 'Feste Pauschale je Unternehmen – unabhängig von der Benutzerzahl.',
    features: [
      { icon: 'repeat', titel: 'Wiederkehrende Wartungen', text: 'Wartungsaufgaben einmal planen – sie stehen zum richtigen Zeitpunkt wieder an.' },
      { icon: 'file', titel: 'Serviceverträge zentral', text: 'Verträge an einer Stelle verwalten und Laufzeiten im Blick behalten.' },
      { icon: 'bell', titel: 'Automatisch zur Aufgabe', text: 'Steht eine Wartung an oder läuft ein Vertrag aus, entsteht daraus eine Aufgabe für die zuständige Person.' },
      { icon: 'link', titel: 'Verknüpft mit Inventar', text: 'Wartungen hängen an Geräten aus dem Inventar, an Tickets und To-dos.' },
    ],
    illu: {
      titel: 'Wartungen · Anstehend', url: 'app.ctkhub.de/wartungen',
      zeilen: [
        { titel: 'Server-Wartung · quartalsweise', sub: 'Nächster Termin in 5 Tagen', status: 'Geplant', ok: true },
        { titel: 'Druckerservice · halbjährlich', sub: 'Aufgabe erstellt', status: 'Offen' },
        { titel: 'Servicevertrag Netzwerk', sub: 'Läuft in 30 Tagen aus', status: 'Prüfen' },
        { titel: 'Firewall-Update · monatlich', sub: 'Zuletzt erledigt', status: 'Erledigt', ok: true },
      ],
    },
    block: 'geraete',
    verwandt: ['inventar', 'ticketing'],
    seo: {
      title: 'Modul Wartungen – CTK Business Hub',
      description: 'Wartungsplanung im CTK Business Hub: wiederkehrende Wartungen und Serviceverträge zentral verwalten – fällige Termine werden automatisch zur Aufgabe.',
    },
  },
  {
    slug: 'besprechungen',
    name: 'Besprechungen',
    icon: 'users', anim: 'pop',
    farbe: ton(95),
    kurz: 'Protokolle mit den Aufgaben, die daraus entstehen.',
    titel: 'Besprechungen, aus denen etwas folgt',
    lead: 'Protokolle direkt im System – mit den Aufgaben, die daraus entstehen. Wer was bis wann macht, steht nicht in einer Mail, sondern ist verbindlich zugeordnet.',
    preis: '10,00 € pro Monat',
    preisHinweis: 'Feste Pauschale je Unternehmen – unabhängig von der Benutzerzahl.',
    features: [
      { icon: 'file', titel: 'Protokolle', text: 'Besprechungen strukturiert protokollieren und an einem Ort ablegen – auffindbar für alle Beteiligten.' },
      { icon: 'check', titel: 'Aufgaben aus dem Protokoll', text: 'To-dos mit Verantwortlichkeit und Frist direkt aus der Besprechung anlegen.' },
      { icon: 'link', titel: 'Firmen & Kontakte', text: 'Protokolle hängen an denselben Firmen- und Kontaktdaten wie Tickets, To-dos und Inventar.' },
      { icon: 'bell', titel: 'Offene Punkte im Blick', text: 'Aufgaben und Erinnerungen erscheinen im persönlichen Dashboard der Verantwortlichen.' },
    ],
    illu: {
      titel: 'Besprechung · Protokoll', url: 'app.ctkhub.de/besprechungen',
      zeilen: [
        { titel: 'Projekt-Kick-off · Protokoll', sub: '6 Teilnehmer · 3 Aufgaben', status: 'Abgelegt', ok: true },
        { titel: 'Angebot überarbeiten', sub: 'Verantwortlich: M. Huber · Frist Fr.', status: 'Offen' },
        { titel: 'Termin beim Kunden planen', sub: 'Verantwortlich: S. Lang · Frist Mo.', status: 'Offen' },
        { titel: 'Unterlagen versenden', sub: 'Verantwortlich: T. Maier', status: 'Erledigt', ok: true },
      ],
    },
    block: 'organisation',
    verwandt: ['ticketing', 'zeiterfassung'],
    seo: {
      title: 'Modul Besprechungen – CTK Business Hub',
      description: 'Besprechungsprotokolle im CTK Business Hub: Protokolle mit Aufgaben, Verantwortlichkeiten und Fristen – verknüpft mit Firmen und Kontakten.',
    },
  },
  {
    slug: 'abrechnung',
    name: 'Abrechnung',
    icon: 'receipt', anim: 'pop',
    farbe: ton(10),
    kurz: 'Tätigkeiten prüfen, freigeben, ans ERP übergeben.',
    titel: 'Vom erfassten Aufwand zur Abrechnung – ohne Excel',
    lead: 'Gebuchte Tätigkeiten prüfen, freigeben und direkt an Ihr ERP übergeben. Eine gebuchte Tätigkeit wird so zur Abrechnungsposition – ohne Zwischenschritt.',
    preis: '15,00 € pro Monat',
    preisHinweis: 'Feste Pauschale je Unternehmen. Setzt Ticketing voraus (in der Grundlizenz enthalten).',
    features: [
      { icon: 'list', titel: 'Tätigkeiten prüfen', text: 'Alle gebuchten Tätigkeiten an einer Stelle prüfen, bevor sie abgerechnet werden.' },
      { icon: 'check', titel: 'Freigeben', text: 'Freigaben landen direkt bei der zuständigen Person – ohne Papierumlauf.' },
      { icon: 'send', titel: 'Übergabe ans ERP', text: 'Geprüfte Tätigkeiten gehen direkt an das ERP, zum Beispiel an mesonic WinLine – CTK ist zertifizierter mesonic-Partner.' },
      { icon: 'link', titel: 'Durchgängige Kette', text: 'Vom Ticket über die gebuchte Tätigkeit bis zur Abrechnungsposition hängt alles zusammen.' },
    ],
    illu: {
      titel: 'Abrechnung · Tätigkeiten', url: 'app.ctkhub.de/abrechnung',
      zeilen: [
        { titel: 'Ticket #4821 · Fernwartung', sub: '1,5 Std. · Abrechnungsart: Aufwand', status: 'Freigegeben', ok: true },
        { titel: 'Ticket #4817 · Vor-Ort-Einsatz', sub: '3,0 Std. · Abrechnungsart: Aufwand', status: 'Zu prüfen' },
        { titel: 'Ticket #4809 · Einrichtung', sub: '2,0 Std. · Abrechnungsart: Pauschale', status: 'Freigegeben', ok: true },
        { titel: 'Übergabe an ERP', sub: '2 Positionen bereit', status: 'Bereit', ok: true },
      ],
    },
    block: 'abrechnung',
    verwandt: ['ticketing', 'zeiterfassung'],
    seo: {
      title: 'Modul Abrechnung – CTK Business Hub',
      description: 'Abrechnung im CTK Business Hub: gebuchte Tätigkeiten prüfen, freigeben und direkt an das ERP übergeben – ohne Zwischenschritt über Excel.',
    },
  },
  {
    slug: 'kundenportal',
    name: 'Kundenportal',
    icon: 'login', anim: 'nudge',
    farbe: ton(335),
    kurz: 'Zugang für externe Nutzer zum eigenen Ticketstand.',
    titel: 'Ihre Kunden sehen den Ticketstand selbst',
    lead: 'Mit dem Kundenportal erhalten externe Nutzer einen eigenen Zugang zu ihren Tickets. Das spart Rückfragen – auf beiden Seiten.',
    preis: '5,00 € pro Monat',
    preisHinweis: 'Feste Pauschale je Unternehmen. Erweiterung für das Ticketing.',
    features: [
      { icon: 'login', titel: 'Eigener Zugang', text: 'Externe Nutzer melden sich an und sehen den aktuellen Stand ihrer Tickets.' },
      { icon: 'inbox', titel: 'Anliegen direkt einreichen', text: 'Tickets gehen direkt über das Portal ein – mit der Eingangsart Kundenportal.' },
      { icon: 'message', titel: 'Kommunikation am Ticket', text: 'Rückfragen und Antworten laufen direkt am Vorgang statt per Mail.' },
      { icon: 'file', titel: 'Verträge & Geräte', text: 'Kunden sehen ihre Serviceverträge und Geräte ein.' },
    ],
    illu: {
      titel: 'Kundenportal · Meine Tickets', url: 'portal.ctkhub.de',
      zeilen: [
        { titel: 'Ticket #4821 · Drucker im Büro', sub: 'Letzte Antwort vor 2 Std.', status: 'Beantwortet', ok: true },
        { titel: 'Ticket #4815 · Neuer Mitarbeiter', sub: 'In Bearbeitung', status: 'Offen' },
        { titel: 'Ticket #4790 · VPN-Zugang', sub: 'Abgeschlossen', status: 'Erledigt', ok: true },
        { titel: 'Servicevertrag · IT-Betreuung', sub: 'Laufend', status: 'Aktiv', ok: true },
      ],
    },
    block: 'ticketing',
    verwandt: ['ticketing', 'inventar'],
    seo: {
      title: 'Modul Kundenportal – CTK Business Hub',
      description: 'Kundenportal im CTK Business Hub: externe Nutzer sehen den Stand ihrer Tickets, kommunizieren am Vorgang und sehen Serviceverträge und Geräte ein.',
    },
  },
];

export const modul = (slug: string) => MODULE.find((m) => m.slug === slug);
const href = (m: Modul) => `/module/${m.slug}/`;
const vars = (m: Modul) => `--m: ${m.farbe.m}; --m-soft: ${m.farbe.soft}; --m-line: ${m.farbe.line}; --m-hover: ${m.farbe.hover};`;

// ── Header: Dropdown (Desktop) und Liste (mobil) ─────────────────────────
export function navDropdown(): string {
  const items = MODULE.map((m) => `
          <a class="dd-item hov" href="${href(m)}" role="menuitem" style="${vars(m)}">
            <span class="dd-ico">${icon(m.icon, 18, m.anim)}</span>
            <span class="dd-txt"><span class="dd-name">${m.name}</span><span class="dd-kurz">${m.kurz}</span></span>
          </a>`).join('');
  return `<div class="nav-dd">
          <button type="button" class="nav-dd-btn" aria-expanded="false" aria-haspopup="true" aria-controls="nav-dd-panel">Module${icon('chevron', 15, 'none')}</button>
          <div class="nav-dd-panel" id="nav-dd-panel" role="menu">${items}
            <a class="dd-all" href="/#module" role="menuitem">Alle Module im Überblick${icon('arrow', 15, 'nudge')}</a>
          </div>
        </div>`;
}

export function navMobil(): string {
  const items = MODULE.map((m) => `<a href="${href(m)}" class="mm-sub-link" style="${vars(m)}"><span class="dd-ico">${icon(m.icon, 16, m.anim)}</span>${m.name}</a>`).join('');
  return `<details class="mm-group"><summary class="mm-link">Module</summary><div class="mm-sub">${items}<a href="/#module" class="mm-sub-link mm-sub-all">Alle Module im Überblick</a></div></details>`;
}

// ── Startseite: Modulkarten ───────────────────────────────────────────────
export function modulKarten(): string {
  return MODULE.map((m) => `
        <a class="mod-card mod-link hov" href="${href(m)}" style="${vars(m)}">
          <span class="ml-top">
            <span class="ml-ico">${icon(m.icon, 22, m.anim)}</span>
            ${m.badge ? `<span class="ml-badge${m.slug === 'zeiterfassung' ? ' is-accent' : ''}">${m.badge}</span>` : ''}
          </span>
          <span class="ml-name">${m.name}</span>
          <span class="ml-kurz">${m.kurz}</span>
          <span class="ml-more">Mehr erfahren${icon('arrow', 15, 'nudge')}</span>
        </a>`).join('');
}

// ── Modulunterseite ───────────────────────────────────────────────────────
function browserFrame(url: string, inhalt: string): string {
  return `<div class="mp-frame">
          <div class="mp-frame-bar"><span class="mp-dots"><span></span><span></span><span></span></span><span class="mp-url">${url}</span></div>
          ${inhalt}
        </div>`;
}

function illustration(m: Modul): string {
  if (!m.illu) return '';
  const zeilen = m.illu.zeilen.map((z) => `
            <div class="il-row">
              <span class="il-dot">${icon(m.icon, 15, 'none')}</span>
              <span class="il-txt"><span class="il-t">${z.titel}</span><span class="il-s">${z.sub}</span></span>
              <span class="il-pill${z.ok ? ' is-ok' : ''}">${z.status}</span>
            </div>`).join('');
  return browserFrame(m.illu.url, `<div class="il" role="img" aria-label="Illustration: ${m.illu.titel} im CTK Business Hub">
            <div class="il-side" aria-hidden="true"><span></span><span class="is-on"></span><span></span><span></span><span></span></div>
            <div class="il-main" aria-hidden="true">
              <div class="il-head"><span class="il-h">${m.illu.titel}</span><span class="il-btn">+ Neu</span></div>
              <div class="il-filter"><span class="is-on">Alle</span><span>Offen</span><span>Erledigt</span></div>${zeilen}
            </div>
          </div>`);
}

export function modulSeite(m: Modul, bloecke: Record<string, string>): string {
  const visual = m.bild
    ? browserFrame(m.bild.url, `<img src="${m.bild.src}" alt="${m.bild.alt}" width="${m.bild.w}" height="${m.bild.h}" style="display: block; width: 100%; height: auto;">`)
    : illustration(m);

  const features = m.features.map((f) => `
        <div class="mp-feat hov hov-card">
          <span class="mp-feat-ico">${icon(f.icon, 22, 'pop')}</span>
          <h3>${f.titel}</h3>
          <p>${f.text}</p>
        </div>`).join('');

  const block = m.block && bloecke[m.block]
    ? `
  <!-- ── EINBLICK ────────────────────────────────────────── -->
  <section class="mp-sec mp-band">
    <div class="mp-wrap mp-stack">
      <div class="mp-head">
        <span class="pill">${icon('eye', 14, 'none')}Einblick</span>
        <h2>So arbeiten Sie mit dem Modul ${m.name}</h2>
      </div>
${bloecke[m.block]}
    </div>
  </section>`
    : '';

  const zeitHinweis = m.slug === 'zeiterfassung'
    ? `
  <!-- ── EINZELN BUCHBAR ─────────────────────────────────── -->
  <section class="mp-sec">
    <div class="mp-wrap">
      <a class="mp-solo hov" href="/zeiterfassung/">
        <span class="mp-solo-ico">${icon('shield', 26, 'pulse')}</span>
        <span class="mp-solo-txt">
          <span class="mp-solo-k">Auch einzeln buchbar</span>
          <span class="mp-solo-h">Sie suchen nur eine Zeiterfassung?</span>
          <span class="mp-solo-p">Die Zeiterfassung gibt es auch ohne Business Hub – gesetzeskonform, für 2,50 € je Mitarbeiter und Monat zzgl. MwSt. Alles zur Pflicht der Arbeitszeiterfassung und zur Einzellösung finden Sie hier.</span>
        </span>
        <span class="mp-solo-cta">Zur Zeiterfassung${icon('arrow', 16, 'nudge')}</span>
      </a>
    </div>
  </section>`
    : '';

  const verwandt = m.verwandt.map((s) => modul(s)).filter(Boolean) as Modul[];
  const verwandtHtml = verwandt.map((v) => `
        <a class="mod-card mod-link hov" href="${href(v)}" style="${vars(v)}">
          <span class="ml-top"><span class="ml-ico">${icon(v.icon, 22, v.anim)}</span></span>
          <span class="ml-name">${v.name}</span>
          <span class="ml-kurz">${v.kurz}</span>
          <span class="ml-more">Mehr erfahren${icon('arrow', 15, 'nudge')}</span>
        </a>`).join('');

  return `
  <!-- ── MODUL: ${m.name.toUpperCase()} ───────────────────────────────── -->
  <section class="mp-hero" style="${vars(m)}">
    <div class="mp-wrap">
      <div class="mp-hero-grid">
        <div class="mp-hero-txt">
          <nav class="mp-crumbs" aria-label="Brotkrumen"><a href="/">Startseite</a><span aria-hidden="true">/</span><a href="/#module">Module</a><span aria-hidden="true">/</span><span aria-current="page">${m.name}</span></nav>
          <span class="mp-eyebrow">${icon(m.icon, 15, m.anim)}Modul ${m.name}</span>
          <h1>${m.titel}</h1>
          <p class="mp-lead">${m.lead}</p>
          <div class="mp-ctas">
            <a class="btn btn-primary mp-btn" href="${DEMO}" target="_blank" rel="noopener noreferrer">Demo vereinbaren${icon('arrow', 16, 'nudge')}</a>
            <a class="btn btn-ghost mp-btn mp-btn-ghost" href="${m.slug === 'zeiterfassung' ? '/preise/?modus=zeit' : '/preise/'}">Preis berechnen</a>
          </div>
          <div class="mp-price"><span class="mp-price-v">${m.preis}${m.preis.includes('€') ? ' <span class="mp-vat">zzgl. MwSt.</span>' : ''}</span>${m.preisHinweis ? `<span class="mp-price-n">${m.preisHinweis}</span>` : ''}</div>
        </div>
        <div class="mp-hero-vis">
          ${visual}
        </div>
      </div>
    </div>
  </section>

  <!-- ── FUNKTIONEN ──────────────────────────────────────── -->
  <section class="mp-sec">
    <div class="mp-wrap mp-stack">
      <div class="mp-head">
        <span class="pill">${icon('list', 14, 'none')}Funktionen</span>
        <h2>Das leistet das Modul ${m.name}</h2>
      </div>
      <div class="mp-feats${m.features.length === 4 ? ' mp-feats-4' : ''}">${features}
      </div>
    </div>
  </section>
${block}${zeitHinweis}

  <!-- ── KOMBINIERBAR ────────────────────────────────────── -->
  <section class="mp-sec">
    <div class="mp-wrap mp-stack">
      <div class="mp-head">
        <span class="pill">${icon('layers', 14, 'none')}Baukasten</span>
        <h2>Passt gut zusammen mit</h2>
        <p>Alle Module arbeiten auf derselben Datenbasis – mit einer Benutzerlizenz für alle gebuchten Module.</p>
      </div>
      <div class="mp-rel">${verwandtHtml}
        <a class="mp-rel-all hov" href="/#module">${icon('layers', 22, 'pop')}<span>Alle Module im Überblick</span>${icon('arrow', 15, 'nudge')}</a>
      </div>
    </div>
  </section>
${MODUL_CSS}
${ACC_SKRIPT}`;
}

// Klick auf einen Accordion-Punkt (Einblick-Block): springt zu diesem Punkt.
export const ACC_SKRIPT = `<script>
(function () {
  var TAKT = 27000, START = [150, 9150, 18150];
  if (typeof document.getAnimations !== 'function') return;
  document.querySelectorAll('.acc-block').forEach(function (block) {
    block.querySelectorAll('.acc-head').forEach(function (kopf, i) {
      kopf.addEventListener('click', function () {
        document.getAnimations().forEach(function (a) {
          var ziel = a.effect && a.effect.target;
          if (ziel && block.contains(ziel)) a.currentTime = START[i] % TAKT;
        });
      });
    });
  });
})();
</script>`;

const MODUL_CSS = `<style>
  /* ── Modulseiten ──────────────────────────────────────────────────────── */
  .mp-wrap { max-width: 1200px; margin: 0 auto; }
  .mp-stack { display: flex; flex-direction: column; gap: clamp(36px, 4.5vw, 52px); }
  .mp-sec { width: 100%; padding: clamp(52px, 6.5vw, 88px) clamp(20px, 4vw, 32px); background: #ffffff; }
  .mp-band { background: var(--band); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
  .mp-head { display: flex; flex-direction: column; align-items: center; gap: 16px; max-width: 720px; margin: 0 auto; text-align: center; }
  .mp-head h2 { font-size: clamp(28px, 3.8vw, 40px); font-weight: 700; line-height: 1.12; letter-spacing: -0.025em; color: var(--fg); text-wrap: balance; }
  .mp-head p { font-size: 17px; line-height: 1.6; color: var(--muted); text-wrap: pretty; }
  .pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: var(--band-brand); font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--brand); }

  .mp-hero { width: 100%; position: relative; overflow: hidden; padding: clamp(36px, 5vw, 64px) clamp(20px, 4vw, 32px) clamp(56px, 7vw, 88px); border-bottom: 1px solid var(--border);
    background: radial-gradient(1100px 520px at 88% 10%, var(--m-soft) 0%, rgba(255,255,255,0) 70%), linear-gradient(170deg, #f8fbfe 0%, #ffffff 100%); }
  .mp-hero-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: clamp(40px, 5vw, 64px); align-items: center; }
  .mp-hero-txt { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; }
  .mp-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); }
  .mp-crumbs a { color: var(--muted); } .mp-crumbs a:hover { color: var(--brand); }
  .mp-crumbs [aria-current] { color: var(--fg); font-weight: 600; }
  .mp-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 7px 15px; border-radius: 999px; background: var(--m-soft); border: 1px solid var(--m-line); font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--m); }
  .mp-hero h1 { font-size: clamp(34px, 4.8vw, 54px); font-weight: 700; line-height: 1.08; letter-spacing: -0.03em; color: var(--fg); text-wrap: balance; }
  .mp-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.65; color: var(--muted); max-width: 560px; text-wrap: pretty; }
  .mp-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
  .mp-btn { display: inline-flex; align-items: center; gap: 10px; height: 52px; padding: 0 24px; border-radius: 10px; background: var(--brand); color: #ffffff; font-size: 15px; font-weight: 700; }
  .mp-btn:hover { color: #ffffff; }
  .mp-btn-ghost { background: #ffffff; border: 1px solid var(--border); color: var(--brand); }
  .mp-btn-ghost:hover { color: var(--brand); }
  .mp-price { display: flex; flex-direction: column; gap: 2px; padding-left: 14px; border-left: 3px solid var(--m); }
  .mp-price-v { font-size: 16px; font-weight: 700; color: var(--fg); }
  .mp-price-n { font-size: 13px; color: var(--muted); }
  .mp-vat { font-size: 13px; font-weight: 600; color: var(--muted); }
  .mp-hero-vis { position: relative; }

  .mp-frame { border-radius: 15px; border: 1px solid var(--border); background: #ffffff; box-shadow: 0 30px 70px -28px rgba(6,48,79,0.32); overflow: hidden; }
  .mp-frame-bar { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--border); }
  .mp-dots { display: inline-flex; gap: 7px; } .mp-dots span { width: 11px; height: 11px; border-radius: 999px; background: #ff5f57; }
  .mp-dots span:nth-child(2) { background: #febc2e; } .mp-dots span:nth-child(3) { background: #28c840; }
  .mp-url { flex: 1; text-align: center; padding: 5px 14px; border-radius: 999px; background: #f0f0ef; font-size: 12.5px; color: #5d5d5d; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* UI-Illustration für Module ohne Screenshot */
  .il { display: grid; grid-template-columns: 52px 1fr; min-height: 340px; background: #f4f6f9; }
  .il-side { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 18px 0; background: #ffffff; border-right: 1px solid #e3e8ee; }
  .il-side span { width: 26px; height: 26px; border-radius: 8px; background: #eef1f5; }
  .il-side span.is-on { background: var(--m-soft); box-shadow: inset 0 0 0 2px var(--m-line); }
  .il-main { display: flex; flex-direction: column; gap: 10px; padding: clamp(14px, 2.4vw, 22px); }
  .il-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .il-h { font-size: 15px; font-weight: 700; color: var(--fg); }
  .il-btn { padding: 5px 12px; border-radius: 8px; background: var(--m); color: #ffffff; font-size: 12px; font-weight: 700; }
  .il-filter { display: flex; gap: 6px; margin-bottom: 4px; }
  .il-filter span { padding: 3px 10px; border-radius: 999px; background: #ffffff; border: 1px solid #e3e8ee; font-size: 11.5px; color: var(--muted); }
  .il-filter span.is-on { background: var(--m-soft); border-color: var(--m-line); color: var(--m); font-weight: 700; }
  .il-row { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 12px; background: #ffffff; border: 1px solid #e3e8ee; }
  .il-dot { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 9px; background: var(--m-soft); color: var(--m); flex-shrink: 0; }
  .il-txt { display: flex; flex-direction: column; min-width: 0; flex: 1; line-height: 1.35; }
  .il-t { font-size: 13.5px; font-weight: 700; color: var(--fg); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .il-s { font-size: 12px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .il-pill { padding: 3px 10px; border-radius: 999px; background: #fff4e0; color: #8a5300; font-size: 11.5px; font-weight: 700; white-space: nowrap; }
  .il-pill.is-ok { background: #eef7e6; color: #476501; }
  .il-row { animation: ilIn 0.6s cubic-bezier(0.22, 0.61, 0.36, 1) both; }
  .il-row:nth-of-type(2) { animation-delay: 0.35s; } .il-row:nth-of-type(3) { animation-delay: 0.5s; }
  .il-row:nth-of-type(4) { animation-delay: 0.65s; } .il-row:nth-of-type(5) { animation-delay: 0.8s; }
  @keyframes ilIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .il-row { animation: none; } }

  .mp-feats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 20px; }
  .mp-feats-4 { grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); }
  .mp-feat { display: flex; flex-direction: column; gap: 12px; padding: clamp(24px, 3vw, 30px); border-radius: 18px; background: #ffffff; border: 1px solid var(--border); }
  .mp-feat-ico { display: inline-flex; align-items: center; justify-content: center; width: 46px; height: 46px; border-radius: 13px; background: var(--brand-soft); color: var(--brand); }
  .mp-feat h3 { font-size: 18px; font-weight: 700; letter-spacing: -0.01em; color: var(--fg); }
  .mp-feat p { font-size: 15px; line-height: 1.62; color: var(--muted); }

  .mp-solo { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: clamp(18px, 3vw, 32px); padding: clamp(24px, 4vw, 36px) clamp(22px, 4vw, 40px); border-radius: 22px;
    background: linear-gradient(120deg, #062a45 0%, #0b3d63 100%); color: #ffffff; transition: transform 0.18s ease, box-shadow 0.18s ease; }
  .mp-solo:hover { color: #ffffff; transform: translateY(-2px); box-shadow: 0 22px 40px -22px rgba(6,48,79,0.6); }
  .mp-solo-ico { display: inline-flex; align-items: center; justify-content: center; width: 60px; height: 60px; border-radius: 18px; background: var(--accent); color: #062a45; }
  .mp-solo-txt { display: flex; flex-direction: column; gap: 6px; }
  .mp-solo-k { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); }
  .mp-solo-h { font-size: clamp(20px, 2.4vw, 26px); font-weight: 700; letter-spacing: -0.02em; }
  .mp-solo-p { font-size: 15px; line-height: 1.6; color: rgba(255,255,255,0.85); max-width: 640px; }
  .mp-solo-cta { display: inline-flex; align-items: center; gap: 10px; height: 50px; padding: 0 22px; border-radius: 10px; background: var(--accent); color: #062a45; font-size: 15px; font-weight: 700; white-space: nowrap; }
  .mp-solo:hover .mp-solo-cta .lu { transform: translateX(3px); }
  .mp-solo-cta .lu { transition: transform 0.18s ease; }
  @media (max-width: 760px) { .mp-solo { grid-template-columns: 1fr; } .mp-solo-cta { justify-self: start; } }

  .mp-rel { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 16px; }
  .mp-rel-all { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 12px; padding: 24px 22px; border-radius: 16px; border: 1px dashed #cfcfcf; background: var(--surface); color: var(--brand); font-size: 16px; font-weight: 700; }
  .mp-rel-all:hover { border-color: #8bc8fa; background: var(--brand-soft); }

  /* Einblick-Block: auf Unterseiten ohne Spiegelung */
  .mp-band .swap-text { order: 0 !important; }
</style>`;
