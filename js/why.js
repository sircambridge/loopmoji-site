// "Tap any emoji": works out one emoji of a flower, step by step, the way the app does.
// Uses paint, polar, text, $ and still from patterns.js.
(function () {
  const LIST = ['⭐', '🌸', '🦋', '🍓'], RINGS = 4, PETALS = 12, GAP = 36, SPAN = 350;
  const size = (ring) => 12 + 4 * ring;
  const cv = $('flower'), at = { ring: 3, petal: 2 };
  let twist = 8, started = -1e9;
  const angle = (ring, petal) => 30 * petal + twist * ring;
  const spot = (ring, petal) => polar(GAP * ring, angle(ring, petal));

  const name = (value, kind) => { const el = text('b', value); el.className = kind; return el; };
  const count = (value) => name(value, 'count'), constant = (value) => name(value, 'constant');
  function card(title, formula, sum, meaning) {
    const li = document.createElement('li'), code = document.createElement('code');
    code.append(...formula);
    li.append(text('strong', title), code);
    if (sum) li.append(text('span', sum));
    li.append(text('p', meaning));
    return li;
  }
  function show() {
    const { ring, petal } = at, turn = angle(ring, petal), p = spot(ring, petal), x = Math.round(p.x), y = Math.round(p.y);
    $('ring').textContent = ring;
    $('petal').textContent = petal;
    $('twist-value').textContent = twist;
    $('why-steps').replaceChildren(
      card('Which emoji', [count('ring')], '= ' + ring, `Number ${ring} in the list: ${LIST[ring - 1]}`),
      card('1. Move right', [constant('gap'), ' × ', count('ring')], `= ${GAP} × ${ring} = ${GAP * ring}`,
        `This emoji moves ${GAP * ring} steps to the right.`),
      card('2. Turn', ['30 × ', count('petal'), ' + ', constant('twist'), ' × ', count('ring')],
        `= 30 × ${petal} + ${twist} × ${ring} = ${turn}`,
        turn ? `This emoji swings ${turn}° clockwise around the start.` : 'This emoji doesn’t turn.'));
    const ways = [x && `${Math.abs(x)} ${x > 0 ? 'right' : 'left'}`, y && `${Math.abs(y)} ${y > 0 ? 'down' : 'up'}`].filter(Boolean);
    $('why-end').textContent = `All together: it ends up ${ways.join(' and ')} from the start.`;
    cv.setAttribute('aria-label', `A flower of emojis. The one with ring ${ring} and petal ${petal} is marked, with its way from the middle.`);
  }
  function follow(ring, petal) {
    at.ring = Math.min(RINGS, Math.max(1, ring));
    at.petal = (petal + PETALS) % PETALS;
    started = performance.now();
    $('why-tap').hidden = true;
    show();
  }
  for (const button of document.querySelectorAll('[data-follow]')) {
    const by = +button.dataset.by;
    button.onclick = () => (button.dataset.follow === 'ring' ? follow(at.ring + by, at.petal) : follow(at.ring, at.petal + by));
  }
  $('twist').oninput = (e) => { twist = +e.target.value; started = -1e9; show(); };
  cv.onclick = (e) => {
    const r = cv.getBoundingClientRect(), u = Math.min(r.width, r.height) / SPAN;
    const x = (e.clientX - r.left - r.width / 2) / u, y = (e.clientY - r.top - r.height / 2) / u;
    let best = null, near = 30;
    for (let ring = 1; ring <= RINGS; ring++) {
      for (let petal = 0; petal < PETALS; petal++) {
        const p = spot(ring, petal), d = Math.hypot(p.x - x, p.y - y);
        if (d < near) { near = d; best = [ring, petal]; }
      }
    }
    if (best) follow(...best);
  };

  function draw(now) {
    requestAnimationFrame(draw);
    const box = cv.getBoundingClientRect();
    if (!box.width || box.bottom < 0 || box.top > innerHeight) return;
    // First out, then around.
    const t = still.matches ? 2 : Math.min(2, Math.max(0, (now - started) / 700));
    const ease = (v) => v * v * (3 - 2 * v), out = GAP * at.ring * ease(Math.min(1, t)), turn = angle(at.ring, at.petal) * ease(Math.max(0, t - 1));
    const items = [];
    for (let ring = 1; ring <= RINGS; ring++) {
      for (let petal = 0; petal < PETALS; petal++) {
        if (ring === at.ring && petal === at.petal) continue;
        items.push({ ...spot(ring, petal), a: angle(ring, petal) * RAD, s: size(ring) / 28, e: LIST[ring - 1], o: 0.4 });
      }
    }
    paint(cv, items, SPAN, 28);
    const g = cv.getContext('2d'), u = Math.min(cv.width, cv.height) / SPAN;
    g.setTransform(u, 0, 0, u, cv.width / 2, cv.height / 2);
    g.globalAlpha = 1;
    g.lineCap = 'round';
    const way = (color, width) => {
      g.strokeStyle = color; g.lineWidth = width;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(out, 0); g.stroke();
      if (turn) { g.beginPath(); g.arc(0, 0, out, 0, turn * RAD); g.stroke(); }
    };
    way('#fff', 7);
    way('#C62338', 3);
    g.fillStyle = '#17171C';
    g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill();
    const p = polar(out, turn), r = size(at.ring) / 2 + 7;
    g.beginPath(); g.arc(p.x, p.y, r, 0, 7);
    g.fillStyle = '#FFE04D'; g.fill();
    g.lineWidth = 2.5; g.strokeStyle = '#17171C'; g.stroke();
    g.translate(p.x, p.y); g.rotate(turn * RAD);
    g.font = size(at.ring) + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    g.fillStyle = '#000';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(LIST[at.ring - 1], 0, 0);
  }
  show();
  requestAnimationFrame(draw);
})();
