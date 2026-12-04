import { useRef, useState } from 'react';
import { ArrowRight, Shield, Sparkles, Mail, ChevronRight, ChevronLeft } from 'lucide-react';
import logo1 from './assets/logo 1.png';
import proiectArhitectural from './assets/portofoliu-real/lucrare-reala-05.jpeg';
import portofoliu1 from './assets/portofoliu/portofoliu-1.jpg';
import portofoliu2 from './assets/portofoliu/portofoliu-2.jpg';
import portofoliu3 from './assets/portofoliu/portofoliu-3.jpg';
import portofoliu4 from './assets/portofoliu/portofoliu-4.jpg';
import portofoliu5 from './assets/portofoliu/portofoliu-5.jpg';
import portofoliu6 from './assets/portofoliu/portofoliu-6.jpg';
import portofoliu7 from './assets/portofoliu/portofoliu-7.jpg';
import portofoliu8 from './assets/portofoliu/portofoliu-8.jpg';
import portofoliu9 from './assets/portofoliu/portofoliu-9.jpg';
import portofoliu10 from './assets/portofoliu/portofoliu-10.jpg';
import portofoliu11 from './assets/portofoliu/portofoliu-11.jpg';
import portofoliu12 from './assets/portofoliu/portofoliu-12.jpg';
import portofoliu13 from './assets/portofoliu/portofoliu-13.jpg';
import portofoliu14 from './assets/portofoliu/portofoliu-14.jpg';
import lucrareReala1 from './assets/portofoliu-real/lucrare-reala-01.jpeg';
import lucrareReala2 from './assets/portofoliu-real/lucrare-reala-02.jpeg';
import lucrareReala3 from './assets/portofoliu-real/lucrare-reala-03.jpeg';
import lucrareReala4 from './assets/portofoliu-real/lucrare-reala-04.jpeg';
import lucrareReala5 from './assets/portofoliu-real/lucrare-reala-05.jpeg';
import lucrareReala6 from './assets/portofoliu-real/lucrare-reala-06.jpeg';
import lucrareReala7 from './assets/portofoliu-real/lucrare-reala-07.jpeg';
import lucrareReala8 from './assets/portofoliu-real/lucrare-reala-08.jpeg';
import lucrareReala9 from './assets/portofoliu-real/lucrare-reala-09.jpeg';
import lucrareReala10 from './assets/portofoliu-real/lucrare-reala-10.jpeg';
import lucrareReala11 from './assets/portofoliu-real/lucrare-reala-11.jpeg';
import lucrareReala12 from './assets/portofoliu-real/lucrare-reala-12.jpeg';
import lucrareReala13 from './assets/portofoliu-real/lucrare-reala-13.jpeg';
import lucrareReala14 from './assets/portofoliu-real/lucrare-reala-14.jpeg';
import lucrareReala15 from './assets/portofoliu-real/lucrare-reala-15.jpeg';
import lucrareReala16 from './assets/portofoliu-real/lucrare-reala-16.jpeg';
import lucrareReala17 from './assets/portofoliu-real/lucrare-reala-17.jpeg';
import lucrareReala18 from './assets/portofoliu-real/lucrare-reala-18.jpeg';
import nouBazaX from './assets/lucrari-noi/baza-x-serie.jpg';
import nouMecanism from './assets/lucrari-noi/mecanism-pat.jpg';
import nouSuportMasurat from './assets/lucrari-noi/suport-masurat.jpg';
import nouSuportiAlbi from './assets/lucrari-noi/suporti-albi.jpg';
import nouSuportT from './assets/lucrari-noi/suport-t.jpg';
import nouDisc from './assets/lucrari-noi/disc-perforat.jpg';
import lsMasa from './assets/randari-noi/masa-x-loft.jpg';
import lsManere from './assets/randari-noi/manere-bucatarie.jpg';
import lsRaft from './assets/randari-noi/raft-geometric.jpg';
import lsLoft from './assets/randari-noi/perete-loft.jpg';
import lsVin from './assets/randari-noi/suport-vin-perete.jpg';
import lsGratar from './assets/randari-noi/gratar-terasa.jpg';
import hsBucatarie from './assets/randari-noi/bucatarie-picior-u.jpg';
import hsCafenea from './assets/randari-noi/cafenea-bistro.jpg';
import hsCasa from './assets/randari-noi/masa-casa-maramures.jpg';
import hsMasuta from './assets/randari-noi/masuta-cafea-x.jpg';
import hsSuporti from './assets/randari-noi/suporti-raft.jpg';
import hsGratarLac from './assets/randari-noi/gratar-lac.jpg';
import catLaser from './assets/randari-noi/debitare-laser.jpg';
import catAbkant from './assets/randari-noi/abkant-cnc.jpg';
import catSudura from './assets/randari-noi/sudura-cadru.jpg';
import catScari from './assets/randari-noi/scari-balustrade.jpg';
import catSerie from './assets/lucrari-noi/cadre-ambalate.jpg';

const HERO_COL_A = [
  { img: lsMasa, label: 'Picioare de masă', href: '/picioare-masa-metalice', alt: 'Masă din stejar pe picioare metalice X' },
  { img: lsManere, label: 'Feronerie de mobilier', href: '/feronerie-accesorii-metalice', alt: 'Mânere bară din oțel pe dulapuri de stejar' },
  { img: hsCafenea, label: 'Mese pentru cafenele', href: '/confectii-metalice-pensiuni-horeca', alt: 'Mese de cafenea pe picior metalic central' },
  { img: lsLoft, label: 'Pereți loft', href: '/pereti-despartitori-metalici-loft', alt: 'Perete loft cu ramă neagră și sticlă' },
  { img: hsSuporti, label: 'Suporți de raft', href: '/feronerie-accesorii-metalice', alt: 'Polițe de stejar pe suporți metalici negri' },
];
const HERO_COL_B = [
  { img: lsRaft, label: 'Obiecte de design', href: '/obiecte-design-metal', alt: 'Raft geometric din oțel negru' },
  { img: hsBucatarie, label: 'Mese de bucătărie', href: '/picioare-masa-metalice', alt: 'Masă de bucătărie pe picioare metalice U' },
  { img: lsGratar, label: 'Grătare outdoor', href: '/confectii-metalice-pensiuni-horeca', alt: 'Masă-grătar din oțel pe terasă' },
  { img: lsVin, label: 'Suporturi de vin', href: '/obiecte-design-metal', alt: 'Suport metalic pentru vin și pahare' },
  { img: hsCasa, label: 'Baze de masă', href: '/picioare-masa-metalice', alt: 'Masă cu bază metalică într-o casă din lemn' },
  { img: hsMasuta, label: 'Măsuțe de cafea', href: '/picioare-masa-metalice', alt: 'Măsuță de cafea pe bază metalică X' },
];

function HeroCard({ img, label, href, alt, eager }) {
  return (
    <a href={href} className="hero-card group relative block overflow-hidden rounded-[1.6rem] border border-white/10">
      <img src={img} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 pt-14">
        <span className="text-sm font-semibold text-[#f8f1e5]">{label}</span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#c5a059] text-[#0a0a0a] transition group-hover:translate-x-0.5">→</span>
      </span>
    </a>
  );
}

const LIFESTYLE = [
  { img: lsMasa, label: 'Picioare și cadre de masă', href: '/picioare-masa-metalice', alt: 'Masă din stejar pe picioare metalice X (randare)' },
  { img: lsManere, label: 'Feronerie de mobilier', href: '/feronerie-accesorii-metalice', alt: 'Mânere bară din oțel pe dulapuri de stejar (randare)' },
  { img: lsRaft, label: 'Obiecte de design', href: '/obiecte-design-metal', alt: 'Raft geometric din oțel negru (randare)' },
  { img: lsLoft, label: 'Pereți loft', href: '/pereti-despartitori-metalici-loft', alt: 'Perete loft cu ramă neagră și sticlă (randare)' },
  { img: lsVin, label: 'Suporturi de vin', href: '/obiecte-design-metal', alt: 'Suport metalic pentru vin și pahare (randare)' },
  { img: lsGratar, label: 'Grătare și outdoor', href: '/confectii-metalice-pensiuni-horeca', alt: 'Masă-grătar din oțel pe terasă (randare)' },
];
import { contactInfo } from './productsData.js';
import { CatalogShowroom } from './CatalogShowroom.jsx';

import { SiteShell, useShop } from './components/Layout.jsx';
import { DropZone, GdprConsent } from './components/ui.jsx';
import { sendLead } from './lib/leads.js';
import { telLink } from './siteConfig.js';

const portfolioImages = [
  // ── Lucrări reale noi (sept. 2026): producție pentru mobilier ──
  nouBazaX, nouMecanism, nouSuportMasurat, nouSuportiAlbi, nouSuportT, nouDisc,
  // ── Lucrări reale, din șantier/atelier (2026) ──
  lucrareReala1, lucrareReala2, lucrareReala3, lucrareReala4, lucrareReala5, lucrareReala6,
  lucrareReala7, lucrareReala8, lucrareReala9, lucrareReala10, lucrareReala11, lucrareReala12,
  lucrareReala13, lucrareReala14, lucrareReala15, lucrareReala16, lucrareReala17, lucrareReala18,
  // ── Arhivă randări/foto anterioare ──
  portofoliu10, portofoliu9, portofoliu11, portofoliu12, portofoliu13,
  portofoliu1, portofoliu2, portofoliu3, portofoliu4, portofoliu5, portofoliu6, portofoliu7, portofoliu8,
  portofoliu14,
];

const TOP_CATEGORIES = [
  ['Picioare de masă', '/picioare-masa-metalice', lsMasa],
  ['Mobilier industrial', '/mobilier-metalic-industrial', hsCafenea],
  ['Feronerie custom', '/feronerie-accesorii-metalice', lsManere],
  ['Obiecte de design', '/obiecte-design-metal', lsRaft],
  ['Pereți loft', '/pereti-despartitori-metalici-loft', lsLoft],
  ['Serie mică pentru producători', '/somiere-metalice-serie', catSerie],
  ['Piese după desen', '/debitare-laser-teava-tabla', catLaser],
  ['Scări și balustrade', '/scari-metalice', catScari],
];

const CUSTOM_WORK = [
  ['Mese și picioare de masă', '/picioare-masa-metalice'],
  ['Mobilier industrial', '/mobilier-metalic-industrial'],
  ['Rafturi și etajere', '/mobilier-metalic-industrial'],
  ['Feronerie custom', '/feronerie-accesorii-metalice'],
  ['Mânere și balamale', '/feronerie-accesorii-metalice'],
  ['Obiecte de design și metal art', '/obiecte-design-metal'],
  ['Suporturi de vin și rafturi decorative', '/obiecte-design-metal'],
  ['Pereți despărțitori loft', '/pereti-despartitori-metalici-loft'],
  ['Cadre de pat și somiere', '/somiere-metalice-serie'],
  ['Firme și panouri debitate laser', '/confectii-metalice-pensiuni-horeca'],
  ['Piese după desen DXF', '/debitare-laser-teava-tabla'],
  ['Piese strunjite și frezate CNC', '/prelucrari-metalice-cnc'],
  ['Grătare și vetre de foc', '/confectii-metalice-pensiuni-horeca'],
  ['Scări metalice', '/scari-metalice'],
  ['Balustrade', '/balustrade-metalice'],
  ['Porți și garduri', '/porti-garduri-metalice'],
  ['Copertine și grilaje', '/copertine-grilaje-metalice'],
  ['Structuri metalice', '/confectii-metalice-la-comanda'],
  ['Proiectare 3D', '/proiectare-3d-confectii-metalice'],
];

function HomePage() {
  const { addToCart, requestQuote } = useShop();
  const [portfolioExpanded, setPortfolioExpanded] = useState(false);
  const [workExpanded, setWorkExpanded] = useState(false);
  const [consultStatus, setConsultStatus] = useState('idle'); // idle | sending | sent | error
  const [proiectStatus, setProiectStatus] = useState('idle'); // idle | sending | sent | error

  const handleConsultSubmit = async (e) => {
    e.preventDefault();
    setConsultStatus('sending');
    try {
      await sendLead(e.target, { _subject: 'Cerere Consultanță Tehnică — KRAFT Metalworks' });
      setConsultStatus('sent');
      e.target.reset();
    } catch (err) {
      setConsultStatus('error');
    }
  };

  const handleProiectSubmit = async (e) => {
    e.preventDefault();
    setProiectStatus('sending');
    try {
      await sendLead(e.target, { _subject: 'Cerere Proiect Custom — KRAFT Metalworks' });
      setProiectStatus('sent');
      e.target.reset();
    } catch (err) {
      setProiectStatus('error');
    }
  };
  const portfolioScrollRef = useRef(null);

  const scrollPortfolio = (dir) => {
    const el = portfolioScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <>
        <section id="home" className="hero-v2 relative overflow-hidden bg-[#0a0a0a]">
          <style>{`
            .hero-v2{background:radial-gradient(60% 55% at 18% 35%, rgba(197,160,89,.16), transparent 70%), radial-gradient(40% 40% at 90% 10%, rgba(197,160,89,.08), transparent 70%), #0a0a0a}
            .hero-col{display:flex;flex-direction:column;gap:1rem}
            .hero-track-up{animation:heroUp 60s linear infinite}
            .hero-track-down{animation:heroDown 60s linear infinite}
            .hero-rail:hover .hero-track-up,.hero-rail:hover .hero-track-down,.hero-row:hover .hero-track-x{animation-play-state:paused}
            @keyframes heroUp{from{transform:translateY(0)}to{transform:translateY(-50%)}}
            @keyframes heroDown{from{transform:translateY(-50%)}to{transform:translateY(0)}}
            .hero-row{-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
            .hero-rail{-webkit-mask-image:linear-gradient(180deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(180deg,transparent,#000 10%,#000 90%,transparent)}
            .hero-track-x{display:flex;gap:.75rem;width:max-content;animation:heroX 55s linear infinite}
            .hero-track-x .hero-card{width:11.5rem}
            @keyframes heroX{from{transform:translateX(0)}to{transform:translateX(-50%)}}
            .hero-mosaic{-webkit-mask-image:linear-gradient(180deg,#000 0%,#000 55%,transparent 100%);mask-image:linear-gradient(180deg,#000 0%,#000 55%,transparent 100%)}
            .hero-mcol{display:flex;flex-direction:column;gap:.6rem}
            .hero-mcol img{aspect-ratio:3/4;width:100%;object-fit:cover;border-radius:1.1rem;border:1px solid rgba(255,255,255,.1)}
            .hero-m1{animation:heroUp 38s linear infinite}
            .hero-m2{animation:heroDown 44s linear infinite}
            .hero-m3{animation:heroUp 50s linear infinite}
            @media (prefers-reduced-motion: reduce){.hero-track-up,.hero-track-down,.hero-track-x,.hero-m1,.hero-m2,.hero-m3{animation:none}}
          `}</style>
          <div aria-hidden="true" className="hero-mosaic pointer-events-none absolute inset-x-0 top-0 grid h-[58svh] grid-cols-3 gap-[.6rem] overflow-hidden px-3 lg:hidden">
            {[['hero-m1', [HERO_COL_A[0], HERO_COL_A[1], HERO_COL_A[2]]], ['hero-m2', [HERO_COL_B[0], HERO_COL_B[1], HERO_COL_B[2]]], ['hero-m3', [HERO_COL_A[3], HERO_COL_A[4], HERO_COL_B[4]]]].map(([cls, items], k) => (
              <div key={k} className={`hero-mcol ${cls}`}>
                {[...items, ...items].map((c, i) => <img key={i} src={c.img} alt="" loading="eager" decoding="async" />)}
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/20 via-transparent to-[#0a0a0a]" />
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-12 pt-[35svh] sm:pt-[44svh] lg:min-h-[calc(100vh-112px)] lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-0 lg:pt-0">
            <div className="lg:col-span-5">
              <h1 className="font-ui text-[11px] font-bold uppercase tracking-[0.24em] text-[#c5a059] sm:text-sm sm:tracking-[0.35em]">
                <span className="sr-only">KRAFT Metalworks — </span>Confecții metalice la comandă
              </h1>
              <p className="mt-6 text-[2.45rem] font-semibold leading-[1.05] text-[#f8f1e5] sm:text-6xl lg:text-[4.2rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Metal făcut pe <span className="italic text-[#c5a059]">măsura</span> spațiului tău.
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#d8ccb6] sm:hidden">Picioare de masă, feronerie, obiecte de design și piese după desen. Livrăm în toată România.</p>
              <p className="mt-5 hidden max-w-xl text-[15px] leading-7 sm:block sm:text-lg sm:leading-8 text-[#d8ccb6] sm:text-lg">
                Picioare și cadre de masă, feronerie de mobilier, obiecte de design și piese după desen, în unicat sau serie mică. Proiectate și realizate în Maramureș, livrate în toată România.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row">
                <a
                  href="#proiecte-custom"
                  onClick={scrollTo('proiecte-custom')}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#c5a059] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#0a0a0a] transition duration-300 hover:bg-[#d4b06a]"
                >
                  Trimite desenul <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="#collection"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 px-7 py-3.5 text-sm uppercase tracking-[0.16em] text-[#f8f1e5] transition duration-300 hover:border-[#c5a059] hover:text-[#c5a059]"
                >
                  Vezi colecția <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <ul className="mt-7 grid max-w-lg grid-cols-3 sm:mt-10 gap-4 border-t border-white/10 pt-6">
                {[['24h', 'preț și termen'], ['1 buc.', 'sau serie mică'], ['RO', 'livrare în toată țara']].map(([big, small]) => (
                  <li key={big}>
                    <p className="text-2xl font-semibold text-[#c5a059]" style={{ fontFamily: "'Playfair Display', serif" }}>{big}</p>
                    <p className="mt-1 text-[11px] uppercase leading-5 tracking-[0.18em] text-[#a99f8c]">{small}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-rail relative hidden h-[calc(100vh-112px)] max-h-[860px] min-h-[620px] overflow-hidden lg:col-span-7 lg:grid lg:grid-cols-2 lg:gap-4">
              <div className="hero-col hero-track-up">
                {[...HERO_COL_A, ...HERO_COL_A].map((c, i) => <HeroCard key={`a${i}`} {...c} eager={i < 2} />)}
              </div>
              <div className="hero-col hero-track-down">
                {[...HERO_COL_B, ...HERO_COL_B].map((c, i) => <HeroCard key={`b${i}`} {...c} eager={i < 2} />)}
              </div>
            </div>

          </div>
        </section>

        <nav aria-label="Ce producem" className="border-y border-white/10 bg-[#0d0d0d] py-8 sm:py-12">
          <style>{`.cat-rail{scroll-padding-left:1.5rem;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}.cat-rail>li{scroll-snap-align:start}`}</style>
          <div className="mx-auto max-w-7xl">
            <div className="mb-5 flex items-end justify-between gap-4 px-6 lg:px-8">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#c5a059] sm:text-xs">Ce producem</p>
              <a href="#proiecte-custom" onClick={scrollTo('proiecte-custom')} className="whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-[#c5a059] underline decoration-[#c5a059]/30 underline-offset-4">Vezi tot →</a>
            </div>
            <ul className="cat-rail hide-scrollbar flex gap-3 overflow-x-auto px-6 pb-1 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-8">
              {TOP_CATEGORIES.map(([label, href, img]) => (
                <li key={label} className="w-[9.25rem] shrink-0 sm:w-[11.5rem] lg:w-auto">
                  <a href={href} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 lg:aspect-[4/3]">
                    <img src={img} alt={label} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-3.5 pt-16">
                      <span className="block text-[13px] font-semibold leading-tight text-[#f8f1e5] sm:text-sm">{label}</span>
                      <span className="mt-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#c5a059]">Vezi →</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <CatalogShowroom onAddToCart={addToCart} onRequestQuote={requestQuote} />

        <section id="heritage" className="bg-[#121212] px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-3xl">
              <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#c5a059]">Proiecte Arhitecturale / B2B</p>
              <h2 className="text-4xl font-semibold leading-tight text-[#c5a059] sm:text-5xl">
                Proiecte pentru arhitecți și designeri.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#cfc5ad]">
                Trimite desenul sau detaliile proiectului și primești o propunere scrisă, cu preț și termen, în 24 de ore.
              </p>
              <nav aria-label="Servicii" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.25em]">
                {[
                  ['Confecții la comandă', '/confectii-metalice-la-comanda'],
                  ['Porți și garduri', '/porti-garduri-metalice'],
                  ['Balustrade', '/balustrade-metalice'],
                  ['Debitare laser', '/debitare-laser-teava-tabla'],
                  ['Somiere de serie', '/somiere-metalice-serie'],
                  ['Scări metalice', '/scari-metalice'],
                  ['Mobilier industrial', '/mobilier-metalic-industrial'],
                ].map(([t, href]) => (
                  <a key={href} href={href} className="text-[#c5a059] underline decoration-[#c5a059]/30 underline-offset-4 transition hover:decoration-[#c5a059]">{t} →</a>
                ))}
              </nav>
            </div>

            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              {/* Left: image + feature cards */}
              <div className="space-y-6">
                <div className="relative overflow-hidden rounded-[2rem] border border-white/5 shadow-luxe bg-[#0a0a0a]">
                  <img
                    src={proiectArhitectural}
                    alt="Debitare laser KRAFT Metalworks"
                    className="w-full h-auto block max-h-[85vh] object-contain"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 to-black/65" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/5 bg-white/10 p-5 backdrop-blur-md">
                    <div className="flex items-center gap-3 text-[#c5a059]">
                      <Sparkles className="h-4 w-4" />
                      <span className="uppercase tracking-[0.25em] text-xs">Orice culoare RAL</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#cfc5ad]">
                      Vopsire electrostatică în culoarea proiectului tău.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/5 bg-white/10 p-5 backdrop-blur-md">
                    <div className="flex items-center gap-3 text-[#c5a059]">
                      <Shield className="h-4 w-4" />
                      <span className="uppercase tracking-[0.25em] text-xs">Desen sau doar idee</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#cfc5ad]">
                      Pornim de la desenul tău. Dacă ai doar ideea, facem noi modelul 3D.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: consultancy form */}
              {consultStatus === 'sent' ? (
                <div className="flex flex-col items-center justify-center rounded-[2rem] border border-[#c5a059]/30 bg-[#c5a059]/10 p-8 text-center shadow-luxe">
                  <p className="text-lg font-semibold text-[#f8f1e5]">Cererea a fost trimisă!</p>
                  <p className="mt-2 text-sm text-[#cfc5ad]/70">Echipa KRAFT te contactează în 24 de ore.</p>
                  <button
                    type="button"
                    onClick={() => setConsultStatus('idle')}
                    className="mt-6 rounded-full bg-[#c5a059] px-8 py-3 text-xs uppercase tracking-[0.25em] text-[#0a0a0a] transition hover:bg-[#b79245]"
                  >
                    Trimite altă cerere
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleConsultSubmit}
                  className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md shadow-luxe"
                >
                  <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#c5a059]">Cerere Consultanță Tehnică</p>
                  <div className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                        Nume complet
                        <input type="text" name="nume" placeholder="Ion Popescu" className="mt-2 w-full rounded-3xl border border-white/10 bg-[#0f0f0f] px-4 py-3.5 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20" />
                      </label>
                      <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                        Telefon
                        <input type="tel" name="telefon" required placeholder="+40 7xx xxx xxx" className="mt-2 w-full rounded-3xl border border-white/10 bg-[#0f0f0f] px-4 py-3.5 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20" />
                      </label>
                    </div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Email
                      <input type="email" name="email" placeholder="email@exemplu.ro" className="mt-2 w-full rounded-3xl border border-white/10 bg-[#0f0f0f] px-4 py-3.5 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20" />
                    </label>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Tip Proiect
                      <select name="tip_proiect" className="mt-2 w-full appearance-none rounded-3xl border border-white/10 bg-[#0f0f0f] px-4 py-3.5 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20">
                        <option value="">Selectează tipul proiectului</option>
                        <option>Picioare / baze de masă</option>
                        <option>Mobilier metalic industrial</option>
                        <option>Feronerie și accesorii mobilier</option>
                        <option>Obiect de design din metal</option>
                        <option>Perete despărțitor loft</option>
                        <option>Serie pentru producători</option>
                        <option>Scară, balustradă, poartă</option>
                        <option>Alt proiect custom</option>
                      </select>
                    </label>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Descrierea Proiectului
                      <textarea
                        rows="4"
                        name="descriere"
                        placeholder="Dimensiuni, materiale, destinație, termen dorit, buget estimat..."
                        className="mt-2 w-full rounded-[1.5rem] border border-white/10 bg-[#0f0f0f] px-4 py-3.5 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20"
                      />
                    </label>
                    <div>
                      <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">Schițe / Planuri / Fotografii (opțional)</p>
                      <DropZone title="Trage fișierele sau apasă pentru a selecta" />
                    </div>
                    <GdprConsent />
                    <button
                      type="submit"
                      disabled={consultStatus === 'sending'}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#c5a059] px-8 py-4 text-sm uppercase tracking-[0.25em] text-[#0a0a0a] transition duration-300 hover:bg-[#b79245] hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {consultStatus === 'sending' ? 'Se trimite...' : 'Trimite Cererea'} <ArrowRight className="h-4 w-4" />
                    </button>
                    {consultStatus === 'error' && (
                      <p className="text-center text-xs text-red-400">A apărut o eroare. Sună-ne direct la {contactInfo.phone}.</p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        <section id="story" className="px-6 py-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-[#c5a059]">Despre noi</p>
              <h2 className="text-4xl font-semibold leading-tight text-[#c5a059] sm:text-5xl">
                Din desenul tău, în metal.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-[#cfc5ad]">
                Proiectăm piesa și o livrăm în toată România, cu un singur om de contact.
              </p>
              <a href="#proiecte-custom" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-[#c5a059] underline decoration-[#c5a059]/40 underline-offset-4 transition hover:decoration-[#c5a059]">
                Vezi portofoliul nostru <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid grid-cols-3 gap-2.5 sm:col-span-2 sm:gap-4">
                {[[catLaser, 'Debitare laser'], [catAbkant, 'Îndoire CNC'], [catSudura, 'Sudură']].map(([img, cap]) => (
                  <figure key={cap} className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 sm:rounded-3xl">
                    <img src={img} alt={cap} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2.5 pt-10 text-[10px] uppercase tracking-[0.2em] text-[#f8f1e5] sm:p-4 sm:text-xs">{cap}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="rounded-3xl border border-white/5 bg-white/10 p-8 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.25em] text-[#c5a059]">Tot procesul, într-un singur loc</p>
                <p className="mt-4 text-sm leading-7 text-[#cfc5ad]">Debitare laser, îndoire CNC, sudură și vopsire, cu un singur om de contact de la schiță până la livrare.</p>
              </div>
              <div className="rounded-3xl border border-white/5 bg-white/10 p-8 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.25em] text-[#c5a059]">Preț scris, pe fiecare reper</p>
                <p className="mt-4 text-sm leading-7 text-[#cfc5ad]">Trimiți desenul sau o poză și primești oferta detaliată, cu preț și termen, în 24 de ore.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="la-tine" className="bg-[#0a0a0a] px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.35em] text-[#c5a059]">Cum arată la tine</p>
              <h2 id="la-tine" className="mt-4 text-3xl font-semibold text-[#f8f1e5] sm:text-4xl">Piesele noastre, în spații reale de locuit.</h2>
              <p className="mt-4 text-base leading-8 text-[#cfc5ad]">Cum se potrivesc piesele KRAFT în casă, în pensiune sau în showroom.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {LIFESTYLE.map(({ img, label, href, alt }) => (
                <a key={label} href={href} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
                  <img src={img} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-16 sm:p-6 sm:pt-20">
                    <span className="block text-sm font-semibold text-[#f8f1e5] sm:text-lg">{label}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.25em] text-[#c5a059]">Vezi detalii →</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="proiecte-custom" className="bg-[#0d0d0d] px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div>
              <div className="mb-10 max-w-2xl">
                <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#c5a059]">Proiect la Comandă (Portofoliu)</p>
                <h3 className="text-3xl font-semibold leading-tight text-[#f8f1e5] sm:text-4xl">
                  Ai o idee? Hai s-o construim împreună.
                </h3>
                <p className="mt-4 text-base leading-8 text-[#cfc5ad]/80">
                  Completează formularul cu detaliile proiectului tău și adaugă schițe sau fotografii. Echipa Kraft te contactează în 24 de ore.
                </p>
              </div>

              <div className="mb-16">
                <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#c5a059]">Ce putem face la comandă</p>
                <ul className="flex flex-wrap gap-2.5">
                  {CUSTOM_WORK.map(([label, href], idx) => (
                    <li key={label} className={!workExpanded && idx >= 8 ? 'hidden sm:block' : undefined}>
                      <a
                        href={href}
                        className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-[#d8ccb6] transition hover:border-[#c5a059]/60 hover:text-[#c5a059]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                {!workExpanded && (
                  <button
                    type="button"
                    onClick={() => setWorkExpanded(true)}
                    className="mt-4 inline-flex rounded-full border border-[#c5a059]/60 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-[#c5a059] transition hover:bg-[#c5a059] hover:text-[#0a0a0a] sm:hidden"
                  >
                    Vezi toate ({CUSTOM_WORK.length}) ▾
                  </button>
                )}
                <p className="mt-6 text-sm leading-7 text-[#cfc5ad]/80">
                  Nu e în listă? Dacă e din metal, probabil îl putem face.{' '}
                  <a href="/confectii-metalice-la-comanda" className="text-[#c5a059] underline decoration-[#c5a059]/30 underline-offset-4 hover:decoration-[#c5a059]">
                    Vezi tot ce producem la comandă →
                  </a>
                </p>
              </div>

              <div className="mb-16">
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#c5a059]">Selecție de lucrări finalizate</p>
                  <div className="hidden gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollPortfolio(-1)}
                      aria-label="Derulează la stânga"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#c5a059] transition hover:border-[#c5a059]/60 hover:bg-[#c5a059]/10"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollPortfolio(1)}
                      aria-label="Derulează la dreapta"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#c5a059] transition hover:border-[#c5a059]/60 hover:bg-[#c5a059]/10"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div
                  ref={portfolioScrollRef}
                  className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {(portfolioExpanded ? portfolioImages : portfolioImages.slice(0, 6)).map((src, i) => (
                    <div
                      key={i}
                      className="aspect-square w-[70%] flex-shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:w-[45%] lg:w-[23%]"
                    >
                      <img src={src} alt={`Lucrare KRAFT Metalworks ${i + 1}`} className="h-full w-full object-cover transition duration-500 hover:scale-105" loading="lazy" decoding="async" />
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                  <p className="text-xs text-[#cfc5ad]/70">Exemple din proiectele noastre — portofoliul complet este în continuă extindere.</p>
                  {!portfolioExpanded && portfolioImages.length > 6 && (
                    <button
                      type="button"
                      onClick={() => setPortfolioExpanded(true)}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c5a059]/40 bg-[#c5a059]/5 px-6 py-3 text-xs uppercase tracking-[0.25em] text-[#c5a059] transition duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/10"
                    >
                      Vezi mai multe lucrări <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {proiectStatus === 'sent' ? (
                <div className="flex flex-col items-center justify-center rounded-[2rem] border border-[#c5a059]/30 bg-[#c5a059]/10 p-10 text-center shadow-luxe lg:p-14">
                  <p className="text-xl font-semibold text-[#f8f1e5]">Cererea de proiect a fost trimisă!</p>
                  <p className="mt-2 text-sm text-[#cfc5ad]/70">Echipa KRAFT te contactează în 24 de ore.</p>
                  <button
                    type="button"
                    onClick={() => setProiectStatus('idle')}
                    className="mt-6 rounded-full bg-[#c5a059] px-8 py-3 text-xs uppercase tracking-[0.25em] text-[#0a0a0a] transition hover:bg-[#b79245]"
                  >
                    Trimite altă cerere
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleProiectSubmit}
                  className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md shadow-luxe lg:p-12"
                >
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Nume complet
                      <input type="text" name="nume" placeholder="Ion Popescu" className="mt-3 w-full rounded-3xl border border-white/10 bg-[#111111] px-4 py-4 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20" />
                    </label>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Email
                      <input type="email" name="email" placeholder="email@exemplu.ro" className="mt-3 w-full rounded-3xl border border-white/10 bg-[#111111] px-4 py-4 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20" />
                    </label>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Telefon
                      <input type="tel" name="telefon" required placeholder="+40 7xx xxx xxx" className="mt-3 w-full rounded-3xl border border-white/10 bg-[#111111] px-4 py-4 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20" />
                    </label>
                  </div>

                  <div className="mt-6">
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Tip Proiect
                      <select name="tip_proiect" className="mt-3 w-full appearance-none rounded-3xl border border-white/10 bg-[#111111] px-4 py-4 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20">
                        <option value="">Selectează tipul proiectului</option>
                        <option value="balustrada">Balustradă / Scară</option>
                        <option value="poarta">Poartă / Gard</option>
                        <option value="mobilier">Mobilier Metalic</option>
                        <option value="pergola">Pergolă / Structură Exterioară</option>
                        <option value="feronerie">Feronerie Custom</option>
                        <option value="arta">Artă / Sculptură</option>
                        <option value="altele">Altele</option>
                      </select>
                    </label>
                  </div>

                  <div className="mt-6">
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">
                      Detalii Tehnice
                      <textarea
                        rows="5"
                        name="detalii"
                        placeholder="Dimensiuni, materiale preferate, destinație (interior/exterior), volum estimat, termen dorit..."
                        className="mt-3 w-full rounded-[1.5rem] border border-white/10 bg-[#111111] px-4 py-4 text-sm text-[#f8f1e5] outline-none transition focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20"
                      />
                    </label>
                  </div>

                  <div className="mt-6">
                    <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#cfc5ad]">Schițe / Fotografii (opțional)</p>
                    <DropZone large title="Trage fișierele aici sau apasă pentru a selecta" />
                  </div>
                  <GdprConsent className="mt-6" />

                  <button
                    type="submit"
                    disabled={proiectStatus === 'sending'}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c5a059] px-8 py-4 text-sm uppercase tracking-[0.25em] text-[#0a0a0a] transition duration-300 hover:bg-[#b79245] hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {proiectStatus === 'sending' ? 'Se trimite...' : 'Trimite Cererea de Proiect'} <ArrowRight className="h-4 w-4" />
                  </button>
                  {proiectStatus === 'error' && (
                    <p className="mt-4 text-center text-xs text-red-400">A apărut o eroare. Sună-ne direct la {contactInfo.phone}.</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#141414] px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-3xl">
              <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#c5a059]">Contact</p>
              <h2 className="text-4xl font-semibold leading-tight text-[#c5a059] sm:text-5xl">
                Suntem la dispoziția ta.
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-7 sm:text-lg sm:leading-8 text-[#cfc5ad]">
                Fie că ai o întrebare rapidă sau vrei să discuți un proiect, echipa KRAFT Metalworks îți răspunde prompt.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {/* Phone */}
              <a
                href={telLink(contactInfo.phone)}
                className="group flex flex-col gap-5 rounded-3xl border border-[#c5a059]/20 bg-[#c5a059]/5 p-8 backdrop-blur-md transition-all duration-300 hover:border-[#c5a059]/60 hover:bg-[#c5a059]/10 hover:shadow-[0_6px_40px_rgba(197,160,89,0.15)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c5a059]/40 bg-[#c5a059]/15">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#c5a059]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#cfc5ad]/70 mb-2">Sună Acum</p>
                  <p className="text-xl font-bold tracking-wide text-[#c5a059] transition-colors group-hover:text-[#e2bc77]">{contactInfo.phone}</p>
                  <p className="mt-1 text-xs text-[#cfc5ad]/70">Click pentru apel direct</p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${contactInfo.email}`}
                className="group flex flex-col gap-5 rounded-3xl border border-[#c5a059]/20 bg-[#c5a059]/5 p-8 backdrop-blur-md transition-all duration-300 hover:border-[#c5a059]/60 hover:bg-[#c5a059]/10 hover:shadow-[0_6px_40px_rgba(197,160,89,0.15)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c5a059]/40 bg-[#c5a059]/15">
                  <Mail className="h-6 w-6 text-[#c5a059]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#cfc5ad]/70 mb-2">Trimite Email</p>
                  <p className="text-lg font-bold text-[#c5a059] transition-colors group-hover:text-[#e2bc77] break-all">{contactInfo.email}</p>
                  <p className="mt-1 text-xs text-[#cfc5ad]/70">Click pentru email direct</p>
                </div>
              </a>

              {/* Schedule */}
              <div className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c5a059]/30 bg-[#c5a059]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#c5a059]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#cfc5ad]/70 mb-2">Program</p>
                  <p className="text-base font-semibold text-[#f8f1e5]">{contactInfo.schedule}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}

function App() {
  return (
    <SiteShell>
      <HomePage />
    </SiteShell>
  );
}

export default App;
