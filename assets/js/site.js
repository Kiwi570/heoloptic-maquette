/* Effets propres à Héol Optic. Le socle gère l'ouverture, le voile, l'en-tête, le menu, les mesures et la bibliothèque
   d'effets (lignes, mots, cascade, rideau, parallaxe, zoom, trace, plein écran, mots géants, vitesse, magnétique).
   Effets du plan, chacun marqué data-effet :
   - verre-correcteur : la photo d'ouverture de l'accueil est nette à travers le verre, puis partout au défilement ;
   - mise-au-point : les photos passent du flou au net en entrant dans l'écran ;
   - tournee : la route de la tournée (étapes, carte) et le point du camion qui la parcourt ;
   - echelle : la phrase du camion, ligne à ligne, de plus en plus petite ;
   - soleil-tourne, soleil-portrait : les rayons du soleil-œil tournent au défilement ;
   - ouvertures des pages : table-au-soleil, mise-au-point-ouverture, route-du-cap, titre-flou. */
import { demarrer, boucle, etat, versObjet, quand, suivre, lacher } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordinateur = () => window.matchMedia('(min-width: 761px)').matches;

/* ---------- Ouverture de chaque page : surtitre, titre ligne à ligne, texte, actions. ---------- */
const PREMIER = '#debut';
function elementsOuverture() {
  const s = $(PREMIER);
  if (!s) return null;
  return {
    titre: $('h1', s),
    lignes: $$('h1 .hero-ligne', s),
    autres: $$('[data-anime="gsap"]:not(h1)', s),
  };
}
function animerOuverture(tl, t0, rapide = false) {
  const o = elementsOuverture();
  if (!o || !o.titre) return;
  const d = rapide ? 0.75 : 0.9;
  tl.set(o.titre, { opacity: 1 }, t0)
    .fromTo(o.lignes, { y: 0, yPercent: 130 }, { y: 0, yPercent: 0, duration: d, stagger: 0.11, ease: 'power3.out' }, t0)
    .fromTo(o.titre, { filter: 'blur(10px)' }, { filter: 'blur(0px)', duration: d * 0.9, ease: 'power2.out', clearProps: 'filter' }, t0 + 0.05);
  if (o.autres.length) tl.fromTo(o.autres, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'power2.out' }, t0 + 0.2);
  /* Le trait orange sous le mot en italique se dessine à la fin. */
  tl.call(() => o.titre.classList.add('titre-pret'), null, t0 + 0.35);
}
function ouvertureFinale() {
  const o = elementsOuverture();
  if (!o || !o.titre) return;
  gsap.set(o.titre, { opacity: 1, filter: 'none' });
  gsap.set(o.lignes, { y: 0, yPercent: 0 });
  gsap.set(o.autres, { opacity: 1, y: 0 });
  o.titre.classList.add('titre-pret');
}

/* ---------- Mise au point : la version floue s'efface quand la photo entre dans l'écran. ---------- */
function misesAuPoint() {
  $$('[data-mise-au-point]').forEach((fig) => {
    if (fig.querySelector('.mise-au-point-voile')) return;
    const v = document.createElement('div');
    v.className = 'mise-au-point-voile';
    v.setAttribute('aria-hidden', 'true');
    v.style.setProperty('--flou', `url("${fig.dataset.flou}")`);
    if (fig.dataset.flouMobile) { v.style.setProperty('--flou-mobile', `url("${fig.dataset.flouMobile}")`); v.classList.add('a-mobile'); }
    fig.appendChild(v);
    /* Une seule fois : la photo devient nette quand elle entre dans l'écran, et le reste. */
    ST.create({ trigger: fig, start: 'top 82%', once: true, onEnter: () => gsap.to(v, { opacity: 0, duration: 1.2, ease: 'power2.inOut' }) });
  });
}

/* ---------- Verre correcteur de l'accueil (et de l'ouverture des montures). ---------- */
function verreCorrecteur() {
  const zone = $('.verre');
  if (!zone) return;
  const net = $('.verre-net', zone), anneau = $('.verre-anneau', zone), aide = $('.verre-aide', zone), flou = $('.verre-flou', zone);
  if (!net || !anneau) return;
  /* Flou de la version téléphone quand l'image affichée est celle du téléphone. */
  const img = $('img', net);
  const choisirFlou = () => { if (img && /-mobile-/.test(img.currentSrc || '')) flou.style.background = `var(--flou-mobile) 50% 50% / cover no-repeat`; };
  if (img) { img.complete ? choisirFlou() : img.addEventListener('load', choisirFlou, { once: true }); }
  const m = { w: 1, h: 1, d: 200 };
  const p = { x: 0.54, y: 0.56, cx: 0.54, cy: 0.56, k: 0 };
  const mesurer = () => { m.w = zone.clientWidth || 1; m.h = zone.clientHeight || 1; m.d = anneau.offsetWidth || 200; };
  const dessiner = () => {
    const x = p.cx * m.w, y = p.cy * m.h, r0 = m.d / 2 - 5;
    const rMax = Math.hypot(Math.max(x, m.w - x), Math.max(y, m.h - y)) + 4;
    const k = p.k, r = r0 + (rMax - r0) * (k * k * (3 - 2 * k));
    net.style.clipPath = k >= 0.999 ? 'none' : `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
    gsap.set(anneau, { left: x - m.d / 2, top: y - m.d / 2, scale: 1 + k * 0.5, opacity: Math.max(0, 1 - k * 1.7) });
  };
  mesurer(); dessiner();
  ST.addEventListener('refreshInit', mesurer);
  ST.addEventListener('refresh', dessiner);
  /* Au défilement, le verre s'agrandit jusqu'à rendre toute la photo nette. */
  ST.create({ trigger: zone, start: 'center center', end: 'bottom 10%', scrub: 0.5, onUpdate: (s) => { p.k = s.progress; dessiner(); } });
  /* Le verre se déplace au doigt ou à la souris (glisser), avec un lissage qui s'arrête de lui-même. */
  let tire = false, lisse = false;
  const lisser = () => {
    if (lisse) return; lisse = true;
    const pas = () => {
      p.cx += (p.x - p.cx) * 0.22; p.cy += (p.y - p.cy) * 0.22;
      dessiner();
      if (Math.abs(p.x - p.cx) + Math.abs(p.y - p.cy) > 0.0008 || tire) requestAnimationFrame(pas); else { p.cx = p.x; p.cy = p.y; dessiner(); lisse = false; }
    };
    requestAnimationFrame(pas);
  };
  const viser = (e) => {
    const b = zone.getBoundingClientRect(), mx = m.d / 2 / m.w, my = m.d / 2 / m.h;
    p.x = Math.min(1 - mx, Math.max(mx, (e.clientX - b.left) / b.width));
    p.y = Math.min(1 - my, Math.max(my, (e.clientY - b.top) / b.height));
  };
  /* Tant que personne n'y a touché, le verre se promène doucement autour des lunettes : il invite à le prendre.
     Au premier geste sur le verre, la promenade s'arrête pour de bon. */
  let promene = true;
  const base = { x: p.x, y: p.y };
  quand('pret', () => boucle(zone, (dt, t) => {
    if (!promene || tire) return;
    p.x = p.cx = base.x + 0.06 * Math.sin(t * 0.55);
    p.y = p.cy = base.y + 0.04 * Math.sin(t * 0.8 + 1.2);
    dessiner();
  }));
  anneau.addEventListener('pointerdown', (e) => { promene = false; tire = true; anneau.setPointerCapture(e.pointerId); viser(e); lisser(); if (aide) gsap.to(aide, { autoAlpha: 0, duration: 0.4 }); });
  anneau.addEventListener('pointermove', (e) => { if (tire) viser(e); });
  const lacherVerre = () => { tire = false; };
  anneau.addEventListener('pointerup', lacherVerre);
  anneau.addEventListener('pointercancel', lacherVerre);
  /* Les rayons tournent lentement : le verre vit, même immobile. */
  const rayons = $('.soleil-rayons', anneau);
  if (rayons) boucle(anneau, (dt) => { rayons.__a = ((rayons.__a || 0) + dt * 6) % 360; rayons.setAttribute('transform', `rotate(${rayons.__a.toFixed(2)} 100 100)`); });
}

/* Ouverture des montures : le verre posé sur les lunettes, puis toute la photo devient nette. */
let montures = null;
function verreMontures() {
  const s = $('.ouv-montures');
  if (!s) return;
  const net = $('.verre-net', s), badge = $('.ouv-badge--verre', s), flou = $('.ouv-montures-flou', s);
  const img = $('img', net);
  const choisirFlou = () => { if (img && /-mobile-/.test(img.currentSrc || '')) flou.style.background = `var(--flou-mobile) 50% 50% / cover no-repeat`; };
  if (img) { img.complete ? choisirFlou() : img.addEventListener('load', choisirFlou, { once: true }); }
  const etatM = { k: 0 };
  const dessiner = () => {
    const sb = s.getBoundingClientRect(), bb = badge.getBoundingClientRect();
    const x = bb.left - sb.left + bb.width / 2, y = bb.top - sb.top + bb.height / 2, r0 = bb.width / 2 - 5;
    const rMax = Math.hypot(Math.max(x, sb.width - x), Math.max(y, sb.height - y)) + 4;
    const k = etatM.k;
    net.style.clipPath = k >= 0.999 ? 'none' : `circle(${(r0 + (rMax - r0) * k).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
  };
  montures = {
    depart() { etatM.k = 0; dessiner(); gsap.set(badge, { autoAlpha: 1, scale: 1 }); },
    jouer(tl, t0) {
      tl.call(() => { montures.depart(); }, null, Math.max(0, t0 - 0.01));
      tl.to(etatM, { k: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: dessiner }, t0)
        .to(badge, { autoAlpha: 0, scale: 1.6, duration: 0.9, ease: 'power2.in' }, t0 + 0.25);
    },
    final() { etatM.k = 1; dessiner(); gsap.set(badge, { autoAlpha: 0, scale: 1.6 }); },
  };
  montures.depart();
  /* Au défilement, la photo se resserre doucement. */
  gsap.fromTo(net, { scale: 1 }, { scale: 1.08, ease: 'none', scrollTrigger: { trigger: s, start: 'top top', end: 'bottom top', scrub: 0.5 } });
}

/* ---------- Rayons du soleil-œil qui tournent au défilement. ---------- */
function soleilsTournants() {
  $$('[data-effet="soleil-tourne"], [data-effet="soleil-portrait"], .ouv-badge:not(.ouv-badge--verre)').forEach((el) => {
    const g = $('.soleil-rayons', el);
    if (!g) return;
    gsap.fromTo(g, { rotation: -25, svgOrigin: '100 100' }, { rotation: 65, svgOrigin: '100 100', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    if (el.matches('[data-effet="soleil-portrait"], [data-effet="soleil-tourne"]')) {
      gsap.fromTo(el, { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: 0.6 } });
    }
  });
}

/* ---------- Ouvertures des pages : l'image vit au défilement. ---------- */
function imagesOuverture() {
  $$('[data-effet="table-au-soleil"], [data-effet="route-du-cap"]').forEach((fig) => {
    const pic = $('picture', fig) || fig;
    gsap.fromTo(pic, { scale: 1.04, yPercent: 0 }, { scale: 1.12, yPercent: 4, ease: 'none', scrollTrigger: { trigger: fig.closest('section'), start: 'top top', end: 'bottom top', scrub: 0.5 } });
  });
  /* Portrait : léger zoom au défilement. */
  const portrait = $('.ouv-portrait-media');
  if (portrait) gsap.fromTo(portrait, { scale: 1 }, { scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.ouv-portrait', start: 'top top', end: 'bottom top', scrub: 0.5 } });
}

/* ---------- Tournée : la route se dessine (bibliothèque) et le camion la parcourt sur la carte. ---------- */
function tournee() {
  $$('[data-carte]').forEach((fig) => {
    const route = $('[data-route]', fig), camion = $('.carte-camion', fig);
    if (!route || !camion) return;
    let points = null;
    const st = ST.create({ trigger: fig, start: 'top 85%', end: 'bottom 35%', scrub: 0.6, onUpdate: (s) => placer(s.progress) });
    function placer(k) {
      if (!points) return;
      const i = Math.min(points.length - 1, Math.round(k * (points.length - 1)));
      camion.setAttribute('transform', `translate(${points[i][0].toFixed(1)} ${points[i][1].toFixed(1)})`);
    }
    /* Calcul des points après l'ouverture, une seule fois (jamais pendant l'intro ni en plein défilement). */
    quand('pret', () => {
      const L = route.getTotalLength(), n = 120;
      points = Array.from({ length: n + 1 }, (_, i) => { const q = route.getPointAtLength((L * i) / n); return [q.x, q.y]; });
      placer(st.progress);
    });
  });
}

/* ---------- Échelle : la phrase du camion, ligne à ligne. ---------- */
function echelle() {
  const h = $('[data-effet="echelle"]');
  if (!h) return;
  const lignes = $$('.echelle-l', h);
  gsap.set(lignes, { opacity: 0, y: 18 });
  ST.create({
    trigger: h, start: 'top 78%', once: true,
    onEnter: () => {
      if (document.documentElement.dataset.arrivee === 'retour' && Number(getComputedStyle(lignes[0]).opacity) > 0.9) return;
      gsap.fromTo(lignes, { opacity: 0, y: 18, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, stagger: 0.13, ease: 'power2.out', clearProps: 'filter' });
    },
  });
  /* Au défilement, la phrase glisse un peu plus lentement que la page. */
  gsap.fromTo(h, { y: 22 }, { y: -22, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
}

/* ---------- Montures en rangée : elle s'attrape à la souris (inertie), défile au doigt, et glisse un peu au défilement. ---------- */
function rangee() {
  const zone = $('[data-rangee]'), piste = $('[data-effet="montures-rangee"]');
  if (!zone || !piste) return;
  gsap.fromTo(piste, { x: 40 }, { x: -40, ease: 'none', scrollTrigger: { trigger: zone, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  if (!window.matchMedia('(pointer: fine)').matches) return;
  let x0 = 0, s0 = 0, v = 0, dernier = 0, tPrec = 0, bouge = false, actif = false, elan = null;
  const stop = () => { if (elan) { cancelAnimationFrame(elan); elan = null; } };
  zone.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    stop(); actif = true; bouge = false; x0 = e.clientX; s0 = zone.scrollLeft; dernier = e.clientX; tPrec = performance.now(); v = 0;
  });
  window.addEventListener('pointermove', (e) => {
    if (!actif) return;
    const dx = e.clientX - x0;
    if (!bouge && Math.abs(dx) > 4) { bouge = true; zone.classList.add('en-glisse'); }
    if (!bouge) return;
    zone.scrollLeft = s0 - dx;
    const t = performance.now(), dt = Math.max(1, t - tPrec);
    v = (e.clientX - dernier) / dt; dernier = e.clientX; tPrec = t;
  });
  const lacherRangee = () => {
    if (!actif) return;
    actif = false; zone.classList.remove('en-glisse');
    let vit = -v * 16;
    const pas = () => { if (Math.abs(vit) < 0.4) { elan = null; return; } zone.scrollLeft += vit; vit *= 0.92; elan = requestAnimationFrame(pas); };
    if (bouge) elan = requestAnimationFrame(pas);
  };
  window.addEventListener('pointerup', lacherRangee);
  window.addEventListener('pointercancel', lacherRangee);
  zone.addEventListener('dragstart', (e) => e.preventDefault());
}

/* ---------- Pour qui : trois situations, la photo s'ouvre en cercle depuis l'onglet choisi. ---------- */
function pourQui() {
  const onglets = $$('[data-pourqui]');
  if (!onglets.length) return;
  const visuel = $('[data-effet="pour-qui"]');
  const panneaux = $$('[data-panneau]');
  const images = $$('[data-image-pour]');
  panneaux.forEach((p, i) => { p.hidden = i !== 0; });
  const choisir = (b, focus = false) => {
    const cle = b.dataset.pourqui;
    onglets.forEach((o) => { const oui = o === b; o.setAttribute('aria-selected', String(oui)); o.tabIndex = oui ? 0 : -1; });
    panneaux.forEach((p) => { p.hidden = p.dataset.panneau !== cle; });
    const img = images.find((x) => x.dataset.imagePour === cle);
    if (img && !img.classList.contains('pourqui-media--actif')) {
      const avant = images.filter((x) => x.classList.contains('pourqui-media--actif'));
      img.classList.add('pourqui-media--actif');
      gsap.set(img, { zIndex: 2 });
      gsap.fromTo(img, { clipPath: 'circle(0% at 12% 88%)' }, { clipPath: 'circle(150% at 12% 88%)', duration: 0.9, ease: 'power3.inOut', onComplete: () => {
        avant.forEach((x) => { x.classList.remove('pourqui-media--actif'); gsap.set(x, { zIndex: 0 }); });
        gsap.set(img, { zIndex: 1, clearProps: 'clipPath' });
      } });
    }
    if (focus) b.focus();
  };
  onglets.forEach((b, i) => {
    b.tabIndex = i === 0 ? 0 : -1;
    b.addEventListener('click', () => choisir(b));
    b.addEventListener('keydown', (e) => {
      const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      choisir(onglets[(i + n + onglets.length) % onglets.length], true);
    });
  });
  /* Au défilement, la photo se resserre doucement. */
  if (visuel) gsap.fromTo(visuel, { scale: 0.94 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: visuel, start: 'top bottom', end: 'center center', scrub: 0.5 } });
}

/* ---------- La tournée : les étapes s'allument, le camion avance sur la route. ---------- */
function tourneeEtapes() {
  const s = $('.tournee');
  if (!s) return;
  const etapes = $$('.tournee-etape', s), visuels = $$('[data-visuel-etape]', s);
  const route = $('.tournee-route', s), camion = $('.tournee-camion', s);
  let courant = -1;
  const activer = (i) => {
    if (i === courant) return;
    courant = i;
    etapes.forEach((e, k) => e.classList.toggle('est-active', k === i));
    visuels.forEach((v) => v.classList.toggle('est-visible', Number(v.dataset.visuelEtape) === i));
  };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    let largeur = 1;
    const mesurer = () => { largeur = route ? route.clientWidth : 1; };
    mesurer();
    ST.addEventListener('refreshInit', mesurer);
    const st = ST.create({
      trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.4,
      onUpdate: (t) => {
        const p = t.progress;
        if (camion) gsap.set(camion, { x: Math.min(1, (p * 4) / 3) * largeur });
        activer(Math.min(3, Math.floor(p * 4 * 0.999 + 0.0001)));
      },
    });
    return () => { st.kill(); ST.removeEventListener('refreshInit', mesurer); };
  });
  mm.add('(max-width: 760px)', () => {
    const sts = etapes.map((e, i) => ST.create({ trigger: e, start: 'top 60%', end: 'bottom 40%', onToggle: (t) => { if (t.isActive) activer(i); } }));
    return () => sts.forEach((x) => x.kill());
  });
}

/* ---------- Votre commune est-elle sur la tournée ? ---------- */
function commune() {
  const z = $('[data-commune]');
  if (!z) return;
  const champ = $('input', z), bouton = $('[data-commune-bouton]', z), rep = $('[data-commune-reponse]', z);
  let secteurs = [];
  try { secteurs = JSON.parse($('[data-communes]', z).textContent); } catch {}
  const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^(le|la|les|l)[\s'’-]+/, '').replace(/[^a-z]/g, '');
  const villes = $$('.carte-ville');
  const verifier = () => {
    const brut = champ.value.trim();
    rep.hidden = false;
    villes.forEach((v) => v.classList.remove('est-cherchee'));
    if (!brut) { rep.textContent = rep.dataset.vide; rep.dataset.etat = 'vide'; return; }
    const n = norm(brut);
    let trouve = null;
    secteurs.forEach((sct) => sct.communes.forEach((c) => { if (!trouve && norm(c) === n) trouve = { commune: c, secteur: sct.nom }; }));
    const espace = (t) => t.replace(/ ([:!?;])/g, '\u00a0$1');
    if (trouve) {
      rep.textContent = espace(rep.dataset.oui.replace('{commune}', trouve.commune).replace('{secteur}', trouve.secteur));
      rep.dataset.etat = 'oui';
      villes.forEach((v) => { if (norm($('text', v).textContent) === n) v.classList.add('est-cherchee'); });
    } else {
      rep.textContent = espace(rep.dataset.non.replace('{commune}', brut));
      rep.dataset.etat = 'non';
    }
    gsap.fromTo(rep, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
  };
  bouton.addEventListener('click', verifier);
  champ.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); verifier(); } });
  champ.addEventListener('change', () => { if (champ.value.trim()) verifier(); });
}

/* ---------- Petits mouvements de section (service, montures). ---------- */
function mouvementsDivers() {
  const ch = $('[data-effet="conditions-chiffres"]');
  if (ch) gsap.fromTo(ch, { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: ch.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  const mt = $('[data-effet="mallette-titre"]');
  if (mt) gsap.fromTo(mt, { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: mt.closest('section'), start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
}

/* ---------- Questions fréquentes : ouverture et fermeture animées. ---------- */
function faq() {
  $$('.faq-item').forEach((d) => {
    const s = $('summary', d), r = $('.faq-reponse', d);
    s.addEventListener('click', (e) => {
      e.preventDefault();
      if (d.dataset.anim) return;
      d.dataset.anim = '1';
      if (!d.open) {
        d.open = true;
        gsap.fromTo(r, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power2.out', onComplete: () => { gsap.set(r, { clearProps: 'height,opacity' }); delete d.dataset.anim; } });
      } else {
        gsap.to(r, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: () => { d.open = false; gsap.set(r, { clearProps: 'height,opacity' }); delete d.dataset.anim; } });
      }
    });
  });
}

/* ---------- Galerie des montures : filtres. ---------- */
function filtres() {
  const boutons = $$('button[data-filtre]');
  if (!boutons.length) return;
  const items = $$('[data-galerie-grille] > li');
  const compte = $('.filtres-compte');
  const appliquer = (f, anime = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    const visibles = items.filter((it) => f === 'tout' || it.dataset.type === f);
    items.forEach((it) => { it.hidden = !visibles.includes(it); });
    if (compte) compte.textContent = compte.dataset.compteModele.replace('{n}', visibles.length);
    if (anime) gsap.fromTo(visibles, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' });
    const u = new URL(location.href);
    if (f === 'tout') u.searchParams.delete('filtre'); else u.searchParams.set('filtre', f);
    history.replaceState(history.state, '', u);
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre)));
  const depart = new URLSearchParams(location.search).get('filtre');
  if (depart && boutons.some((b) => b.dataset.filtre === depart)) appliquer(depart, false);
}

/* ---------- Visionneuse (galerie des montures, coupures de presse), créée au premier usage. ---------- */
function visionneuse() {
  const declencheurs = $$('[data-visionneuse]');
  if (!declencheurs.length) return;
  let fen = null, img, leg, liste = [], i = 0, retour = null;
  const T = document.documentElement.lang === 'fr' ? { fermer: 'Fermer l’image', prec: 'Image précédente', suiv: 'Image suivante', titre: 'Image agrandie' } : {};
  const plusGrande = (im) => {
    const s = (im.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(/\s+/)).filter((x) => x[0]);
    s.sort((a, b) => parseInt(b[1]) - parseInt(a[1]));
    return s.length ? s[0][0] : im.currentSrc || im.src;
  };
  const creer = () => {
    fen = document.createElement('div');
    fen.className = 'visionneuse'; fen.hidden = true;
    fen.setAttribute('role', 'dialog'); fen.setAttribute('aria-modal', 'true'); fen.setAttribute('aria-label', T.titre);
    fen.setAttribute('data-recouvrement', '');
    fen.innerHTML = `<button type="button" class="visionneuse-fermer">${T.fermer}</button><button type="button" class="visionneuse-nav visionneuse-prec" aria-label="${T.prec}">‹</button><figure class="visionneuse-cadre"><img alt=""><figcaption></figcaption></figure><button type="button" class="visionneuse-nav visionneuse-suiv" aria-label="${T.suiv}">›</button>`;
    document.body.appendChild(fen);
    img = $('img', fen); leg = $('figcaption', fen);
    $('.visionneuse-fermer', fen).addEventListener('click', fermer);
    $('.visionneuse-prec', fen).addEventListener('click', () => montrer(i - 1));
    $('.visionneuse-suiv', fen).addEventListener('click', () => montrer(i + 1));
    fen.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') fermer();
      else if (e.key === 'ArrowLeft') montrer(i - 1);
      else if (e.key === 'ArrowRight') montrer(i + 1);
      else if (e.key === 'Tab') {
        const f = $$('button', fen).filter((b) => !b.hidden);
        const a = f.indexOf(document.activeElement);
        if (e.shiftKey && a <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    let x0 = null;
    fen.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    fen.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50 && e.target.tagName === 'IMG') montrer(i + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  };
  const montrer = (n) => {
    i = (n + liste.length) % liste.length;
    const b = liste[i], im = $('img', b);
    img.src = plusGrande(im); img.alt = im.alt;
    leg.textContent = b.closest('li')?.querySelector('.galerie-legende, h3')?.textContent || '';
    gsap.fromTo(img, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
    $$('.visionneuse-nav', fen).forEach((x) => { x.hidden = liste.length < 2; });
  };
  const ouvrir = (b) => {
    if (!fen) creer();
    retour = b;
    const groupe = b.closest('ul, ol') || document;
    liste = $$('[data-visionneuse]', groupe).filter((x) => !x.closest('[hidden]'));
    fen.hidden = false;
    document.documentElement.classList.add('defilement-bloque');
    suivre(fen);
    montrer(liste.indexOf(b));
    $('.visionneuse-fermer', fen).focus();
  };
  function fermer() {
    fen.hidden = true;
    lacher(fen);
    document.documentElement.classList.remove('defilement-bloque');
    if (retour) retour.focus();
  }
  declencheurs.forEach((b) => b.addEventListener('click', () => ouvrir(b)));
}

/* ---------- Contact : statut du jour, horaires, récapitulatif. ---------- */
function joursFeries(annee) {
  const a = annee % 19, b = Math.floor(annee / 100), c = annee % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mois = Math.floor((h + l - 7 * m + 114) / 31), jour = ((h + l - 7 * m + 114) % 31) + 1;
  const paques = Date.UTC(annee, mois - 1, jour), j = 86400000;
  const fmt = (t) => new Date(t).toISOString().slice(5, 10);
  return new Set(['01-01', '05-01', '05-08', '07-14', '08-15', '11-01', '11-11', '12-25', fmt(paques + j), fmt(paques + 39 * j), fmt(paques + 50 * j)]);
}
function contact() {
  const statut = $('[data-statut]');
  const lignes = $$('.horaires tr[data-jour]');
  if (statut || lignes.length) {
    /* Heure locale du lieu (Bretagne), pas celle du visiteur. */
    const parts = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false })
      .formatToParts(new Date()).map((p) => [p.type, p.value]));
    const jours = { 'dim.': 0, 'lun.': 1, 'mar.': 2, 'mer.': 3, 'jeu.': 4, 'ven.': 5, 'sam.': 6 };
    const j = jours[parts.weekday] ?? new Date().getDay();
    const heure = parseInt(parts.hour, 10) % 24 + parseInt(parts.minute, 10) / 60;
    const ferie = joursFeries(parseInt(parts.year, 10)).has(`${parts.month}-${parts.day}`);
    lignes.forEach((tr) => tr.classList.toggle('aujourdhui', parseInt(tr.dataset.jour, 10) === j));
    if (statut) {
      const t = statut.dataset;
      let cle = 'ferme';
      if (ferie) cle = 'ferie';
      else if (j === 0) cle = 'dimanche';
      else if (heure < 9) cle = 'bientot';
      else if (heure < 20) cle = 'ouvert';
      else if (j === 6) cle = 'samedi';
      const texte = t['s' + cle];
      if (texte) $('[data-statut-texte]', statut).textContent = texte.replace(/ ([:!?;])/g, '\u00a0$1');
      statut.dataset.etat = cle === 'ouvert' || cle === 'bientot' ? 'ouvert' : 'ferme';
    }
  }
  /* Récapitulatif de la demande, en direct. */
  const form = $('[data-formulaire]'), recap = $('[data-recap-liste]');
  if (!form || !recap) return;
  const vide = recap.innerHTML;
  const lire = () => {
    const nom = (n) => $$(`[name="${n}"]:checked`, form).map((x) => x.nextElementSibling.textContent.trim());
    const items = [];
    const q = nom('pour'); if (q.length) items.push(q.join(', '));
    const b = nom('sujet'); if (b.length) items.push(b.join(', '));
    const l = nom('lieu'); if (l.length) items.push(l.join(', '));
    const c = $('[name="commune"]', form).value.trim(); if (c) items.push(c);
    const m = nom('moment'); if (m.length) items.push(m.join(', '));
    recap.innerHTML = items.length ? items.map((x) => `<li>${x.replace(/[<>&]/g, '')}</li>`).join('') : vide;
  };
  form.addEventListener('input', lire);
  form.addEventListener('change', lire);
  lire();
}

/* ---------- 404 : le titre fait la mise au point. ---------- */
function titreFlou(tl, t0) {
  const t = $('[data-effet="titre-flou"]');
  if (!t) return;
  tl.fromTo(t, { letterSpacing: '0.06em' }, { letterSpacing: '0em', duration: 1.1, ease: 'power2.out' }, t0);
}

demarrer({
  preparer() {
    if (!gsap || !ST) return;
    misesAuPoint();
    verreCorrecteur();
    verreMontures();
    soleilsTournants();
    imagesOuverture();
    tournee();
    echelle();
    rangee();
    pourQui();
    tourneeEtapes();
    commune();
    mouvementsDivers();
    faq();
    filtres();
    visionneuse();
    /* Statut du jour : textes rangés dans la page par le gabarit (data-s…). */
    contact();
  },
  /* Intro (2,4 s) : l'horizon se trace, le soleil-œil se lève, le nom passe du flou au net,
     puis le soleil glisse jusqu'à l'objet d'ouverture de la page et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const ciel = $('.ouv-ciel'), svg = $('.ouv-soleil-svg');
    tl.fromTo('.ouv-horizon', { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 0)
      .fromTo(svg, { yPercent: 105 }, { yPercent: 0, duration: 0.75 }, 0.1)
      .fromTo('.ouverture-nom', { opacity: 0, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.55, ease: 'power2.out' }, 0.3)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.55)
      .set(ciel, { clipPath: 'none' }, 0.95)
      .to('.ouverture-nom, .ouverture-ligne, .ouv-horizon', { opacity: 0, duration: 0.25 }, 0.95);
    versObjet(tl, { a: 1.0, duree: 0.5, ouverture: 0.75 });
    if (montures) montures.jouer(tl, 2.05);
    animerOuverture(tl, 1.55);
    titreFlou(tl, 1.6);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    ouvertureFinale();
    if (montures) montures.final();
    $$('.echelle-l').forEach((l) => { gsap.set(l, { opacity: 1, y: 0, filter: 'none' }); });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ delay: 0.12 });
    if (montures) montures.jouer(tl, 0.15);
    animerOuverture(tl, 0, true);
    titreFlou(tl, 0);
  },
});
