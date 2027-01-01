/*
+========================================================================+
| ELISAT DENTAL PRACTICE / BSC ONEPAGER                                  |
| Source code credits and third-party acknowledgements                   |
+========================================================================+
| Developer: Bernd Schreistetter / b.schreistetter@gmx.de                |
| Version: 1.0                                                           |
| Commissioned by: Christoph Pietsch                                     |
+========================================================================+
| Source code copyright: Bernd Schreistetter                             |
| Third-party components retain their respective copyrights/licenses.    |
| Built with Bootstrap 5.3.8, an open-source framework (MIT License).    |
| Bootstrap copyright: The Bootstrap Authors.                            |
| License: assets/vendor/bootstrap-LICENSE.txt                           |
| Bootstrap: @url:`https://getbootstrap.com/`                           |
+========================================================================+
*/
'use strict';

// Navigation & Team Spotlight Helpers
(() => {
  const header = document.getElementById('page-header');
  const nav = document.getElementById('main-nav');
  const menu = document.getElementById('main-nav-links');
  const toggle = document.getElementById('menu-toggle');
  const Collapse = window.bootstrap?.Collapse;
  if (!header || !nav || !menu || !toggle || !Collapse) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 992px)');
  const collapse = Collapse.getOrCreateInstance(menu, { toggle: false });
  const gap = 12;
  let pending = null;
  let frame = 0;
  let closeWhenShown = false;

  function findTarget(hash) {
    if (!hash || hash === '#') return null;
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch (error) {
      if (error instanceof URIError) return null;
      throw error;
    }
  }

  const items = [...nav.querySelectorAll('a.nav-link[href^="#"]')]
    .map(link => ({ link, section: findTarget(link.hash) }))
    .filter(item => item.section);
  let activeLink;
  const headerHeight = () => header.getBoundingClientRect().height;

  header.classList.add('sticky-top');
  menu.classList.add('collapse');
  toggle.classList.remove('d-none');

  function markActive() {
    frame = 0;
    if (!items.length) return;
    const line = headerHeight() + gap + 8;
    let current = items[0];
    for (const item of items) {
      if (item.section.getBoundingClientRect().top > line) break;
      current = item;
    }
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = items[items.length - 1];
    }
    if (current.link === activeLink) return;
    activeLink?.classList.remove('active', 'text-decoration-underline');
    activeLink?.removeAttribute('aria-current');
    activeLink = current.link;
    activeLink.classList.add('active', 'text-decoration-underline');
    activeLink.setAttribute('aria-current', 'location');
  }

  function queueMark() {
    if (!frame) frame = requestAnimationFrame(markActive);
  }

  function flushNavigation() {
    if (!pending) return;
    if (!desktop.matches) {
      if (menu.classList.contains('collapsing')) return;
      if (menu.classList.contains('show')) {
        collapse.hide();
        return;
      }
    }
    const { target, focus, animate } = pending;
    pending = null;
    if (focus) target.focus({ preventScroll: true });
    const top = window.scrollY + target.getBoundingClientRect().top - headerHeight() - gap;
    window.scrollTo({ top: Math.max(0, top), behavior: animate && !reduced.matches ? 'smooth' : 'instant' });
    queueMark();
  }

  function navigate(target, focus, animate) {
    pending = { target, focus, animate };
    flushNavigation();
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const target = findTarget(link.hash);
    if (!target) return;
    event.preventDefault();
    if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
    navigate(target, true, true);
  });

  menu.addEventListener('shown.bs.collapse', () => {
    if (closeWhenShown) {
      closeWhenShown = false;
      collapse.hide();
    } else {
      flushNavigation();
    }
  });
  menu.addEventListener('hidden.bs.collapse', flushNavigation);
  nav.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || desktop.matches || toggle.getAttribute('aria-expanded') !== 'true') return;
    event.preventDefault();
    if (menu.classList.contains('collapsing')) closeWhenShown = true;
    else collapse.hide();
    toggle.focus();
  });
  let focusedNavLink = null;
  document.addEventListener('focusin', event => {
    focusedNavLink = menu.contains(event.target) && event.target.matches('a') ? event.target : null;
  });
  document.addEventListener('focusout', event => {
    if (event.target === focusedNavLink && !event.relatedTarget && desktop.matches) focusedNavLink = null;
  });
  desktop.addEventListener('change', () => {
    const focused = document.activeElement;
    const link = focusedNavLink || (menu.contains(focused) && focused.matches('a') ? focused : null);
    if (!desktop.matches && link && !link.getClientRects().length &&
        (focused === link || focused === document.body)) {
      toggle.focus({ preventScroll: true });
    }
    flushNavigation();
  });

  function alignFragment() {
    const target = findTarget(window.location.hash);
    if (target) navigate(target, false, false);
    else queueMark();
  }
  window.addEventListener('hashchange', () => requestAnimationFrame(alignFragment));
  window.addEventListener('pageshow', event => {
    if (!event.persisted) requestAnimationFrame(alignFragment);
  });
  window.addEventListener('scroll', queueMark, { passive: true });
  window.addEventListener('resize', queueMark);
  reduced.addEventListener('change', () => {
    if (reduced.matches) window.scrollTo({ top: window.scrollY, behavior: 'instant' });
  });
  queueMark();
})();

// Team Spotlight Helper
(() => {
  const team = document.getElementById('team');
  const figure = team?.querySelector('figure');
  const original = figure?.querySelector('img');
  const headings = [...(team?.querySelectorAll('article h3') || [])];
  if (!original || headings.length !== 6) return;
  const supports = window.CSS?.supports;
  if (typeof supports !== 'function' ||
      !(supports.call(window.CSS, 'mask-image', 'url("")') || supports.call(window.CSS, '-webkit-mask-image', 'url("")'))) return;

  const regions = [
    [[127,381],[130,220],[137,175],[162,138],[190,127],[190,89],[205,73],[225,74],[239,89],[239,131],[249,155],[233,210],[245,300],[254,381]],
    [[254,381],[246,302],[227,211],[238,150],[266,126],[273,89],[291,66],[321,62],[341,79],[349,124],[356,169],[365,281],[355,381]],
    [[355,381],[352,294],[351,166],[355,119],[382,98],[385,51],[398,25],[425,22],[442,40],[446,87],[480,108],[495,165],[488,281],[480,381]],
    [[480,381],[476,318],[485,232],[489,177],[506,149],[506,121],[521,96],[549,90],[566,111],[566,145],[590,167],[600,211],[587,295],[595,381]],
    [[595,381],[587,303],[596,232],[585,169],[612,142],[616,109],[628,86],[650,82],[665,91],[667,133],[697,157],[712,203],[705,289],[715,381]],
    [[715,381],[707,310],[710,248],[698,205],[713,160],[721,142],[718,111],[730,87],[751,81],[771,94],[777,114],[771,146],[795,167],[811,205],[802,274],[812,321],[807,381]]
  ];
  const portrait = document.createElement('div');
  portrait.id = 'team-portrait';
  original.before(portrait);
  portrait.append(original);
  original.classList.add('team-original');
  const spotlight = original.cloneNode(false);
  spotlight.removeAttribute('id');
  spotlight.className = 'team-spotlight';
  spotlight.alt = '';
  spotlight.setAttribute('aria-hidden', 'true');
  portrait.append(spotlight);
  const status = document.createElement('figcaption');
  status.id = 'team-selection-status';
  status.className = 'figure-caption mt-2';
  status.setAttribute('aria-live', 'polite');
  status.textContent = 'Klicken Sie auf einen Namen, um die Person im Foto hervorzuheben.';
  figure.append(status);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const interactive = window.matchMedia('(min-width: 768px)');
  const detail = document.createElement('div');
  detail.id = 'team-detail';
  detail.className = 'team-detail';
  detail.setAttribute('aria-live', 'polite');
  detail.setAttribute('aria-atomic', 'true');
  status.removeAttribute('aria-live');
  detail.hidden = true;
  const detailName = document.createElement('strong');
  const detailText = document.createElement('p');
  detailText.className = 'mb-0 mt-1';
  detail.append(detailName, detailText);
  figure.after(detail);
  const reset = document.createElement('button');
  reset.id = 'team-reset';
  reset.type = 'button';
  reset.className = 'btn btn-outline-secondary btn-sm mb-3';
  reset.textContent = 'Alle Personen anzeigen';
  reset.hidden = true;
  detail.after(reset);
  let selectionAnimations = [];
  function cancelSelectionAnimations() {
    selectionAnimations.forEach(animation => animation.cancel());
    selectionAnimations = [];
  }
  function clearSelection() {
    portrait.classList.remove('has-selection');
    delete portrait.dataset.member;
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', 'false');
      button.closest('.card').classList.remove('team-selected');
    });
    status.textContent = 'Alle Personen sind im Foto sichtbar.';
    reset.hidden = true;
    detail.hidden = true;
    cancelSelectionAnimations();
  }
  reset.addEventListener('click', () => {
    const active = buttons.find(button => button.getAttribute('aria-pressed') === 'true');
    clearSelection();
    active?.focus({preventScroll: true});
  });
  team.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const active = buttons.find(button => button.getAttribute('aria-pressed') === 'true');
      const restoreFocus = document.activeElement === reset;
      clearSelection();
      if (restoreFocus) active?.focus({preventScroll: true});
    }
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.team-select, #team-reset')) {
      event.preventDefault();
      if (!event.repeat) event.target.click();
    }
  });
  const buttons = headings.map((heading, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'team-select';
    button.dataset.member = String(index);
    button.textContent = heading.textContent;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', portrait.id);
    const label = document.createElement('span');
    label.className = 'team-name-static';
    label.textContent = button.textContent;
    heading.replaceChildren(label, button);
    button.addEventListener('click', () => {
      if (!interactive.matches) return;
      if (button.getAttribute('aria-pressed') === 'true') {
        clearSelection();
        return;
      }
      reset.hidden = false;
      portrait.dataset.member = String(index);
      portrait.classList.add('has-selection');
      const points = regions[index].map(point => point.join(',')).join(' ');
      const mask = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 381" preserveAspectRatio="none"><defs><filter id="soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="7"/></filter></defs><polygon points="${points}" fill="white" filter="url(#soft)"/></svg>`;
      const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(mask)}")`;
      spotlight.style.maskImage = maskUrl;
      spotlight.style.webkitMaskImage = maskUrl;
      detailName.textContent = button.textContent;
      detailText.textContent = heading.closest('article').querySelector('p')?.textContent || '';
      detail.hidden = false;
      cancelSelectionAnimations();
      if (!reduced.matches && typeof spotlight.animate === 'function' && typeof detail.animate === 'function') {
        selectionAnimations = [
          spotlight.animate([{opacity: 0}, {opacity: 1}], {duration: 220, easing: 'ease-out'}),
          detail.animate([{opacity: 0, transform: 'translateY(4px)'}, {opacity: 1, transform: 'none'}], {duration: 220, easing: 'ease-out'})
        ];
      }
      buttons.forEach((item, position) => {
        item.setAttribute('aria-pressed', String(position === index));
        item.closest('.card').classList.toggle('team-selected', position === index);
      });
      status.textContent = `${button.textContent} ist im Foto hervorgehoben.`;
      const top = portrait.getBoundingClientRect().top;
      const header = document.getElementById('page-header');
      const offset = (header?.getBoundingClientRect().height || 0) + 12;
      if (top < offset || detail.getBoundingClientRect().bottom > innerHeight) {
        window.scrollTo({top: Math.max(0, scrollY + top - offset), behavior: reduced.matches ? 'instant' : 'smooth'});
      }
    });
    return button;
  });
  function updateInteraction() {
    const focused = document.activeElement;
    if (!interactive.matches) clearSelection();
    status.hidden = !interactive.matches;
    buttons.forEach(button => {
      button.hidden = !interactive.matches;
      button.disabled = !interactive.matches;
      button.previousElementSibling.hidden = interactive.matches;
    });
    if (!interactive.matches && (buttons.includes(focused) || focused === reset)) {
      team.focus({preventScroll: true});
    }
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) cancelSelectionAnimations();
  });
  interactive.addEventListener('change', updateInteraction);
  updateInteraction();
})();

// Native links & scroll controls
(() => {
  const tools = document.createElement('nav');
  tools.id = 'page-tools';
  tools.setAttribute('aria-label', 'Seitensteuerung');
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const controls = [
    ['scroll-top', '#home', 'Nach oben zum Seitenanfang', 'Nach oben'],
    ['scroll-down', '#services', 'Nach unten zu den Leistungen', 'Zu den Leistungen']
  ];
  for (const [id, href, label, title] of controls) {
    const link = document.createElement('a');
    link.id = id;
    link.href = href;
    link.setAttribute('aria-label', label);
    link.title = title;
    const svg = document.createElementNS(svgNamespace, 'svg');
    svg.setAttribute('viewBox', '0 0 48 52');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    for (const [className, shape] of [
      ['tooth-outline', 'M24 7C17 3 8 4 6 13c-2 8 3 14 5 21 1 5 2 13 6 13 4 0 2-17 7-17s3 17 7 17c4 0 5-8 6-13 2-7 7-13 5-21C40 4 31 3 24 7Z'],
      ['tooth-arrow', 'm18 23 6-6 6 6m-6-6v13']
    ]) {
      const path = document.createElementNS(svgNamespace, 'path');
      path.setAttribute('class', className);
      path.setAttribute('d', shape);
      svg.append(path);
    }
    link.append(svg);
    tools.append(link);
  }
  document.body.append(tools);
})();
