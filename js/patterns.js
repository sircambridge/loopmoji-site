const RAD = Math.PI / 180;
function paint(cv, items, span, size) {
  const r = cv.getBoundingClientRect();
  if (!r.width || r.bottom < -200 || r.top > innerHeight + 200) return;
  const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(r.width * d), H = Math.round(r.height * d);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'), u = Math.min(W, H) / span;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = Math.max(1, size * u) + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  for (const i of items) {
    const s = i.s ?? 1, c = Math.cos(i.a || 0) * s, n = Math.sin(i.a || 0) * s;
    g.globalAlpha = i.o ?? 1;
    g.setTransform(c, n, -n, c, W / 2 + i.x * u, H / 2 + i.y * u);
    if (i.ring) {
      g.beginPath(); g.arc(0, 0, i.ring * u, 0, 7);
      g.fillStyle = i.fill; g.fill();
      g.lineWidth = 1.5 * u; g.strokeStyle = '#17171C'; g.stroke();
    }
    g.fillStyle = '#000';
    if (i.e) g.fillText(i.e, 0, 0);
  }
}
function polar(d, deg) { return { x: d * Math.cos(deg * RAD), y: d * Math.sin(deg * RAD) }; }
const CLOCKS = ['🕐', '🕑', '🕒', '🕓', '🕔', '🕕', '🕖', '🕗', '🕘', '🕙', '🕚', '🕛'];
const tidy = (v) => +v.toFixed(2);
const G = [
  { name: 'Clock', idea: 'Sharing out a circle', bg: '#D9EBFF', knob: 'count', min: 3, max: 12, step: 1, val: 12, span: 290, size: 30,
    why: 'A full turn is 360°. Share it between the emojis and they land in a perfect ring.',
    lines: (v) => [['Turn  360 ÷ ', v, ' × n'], ['Move out  100 steps']],
    fact: (v) => '360 ÷ ' + v + ' = ' + tidy(360 / v) + '° between each one.',
    ask: 'Which counts give a whole number of degrees? Which ones do not?',
    make: (v, t) => { const o = [], now = Math.floor(t * 1.5) % v + 1; for (let n = 1; n <= v; n++) o.push({ ...polar(100, 360 / v * n - 90), e: CLOCKS[n - 1], ...(n === now ? { ring: 21, fill: '#FFE04D' } : {}) }); return o; } },
  { name: 'Sunflower', idea: 'The golden angle', bg: '#FFE04D', knob: 'angle', min: 135, max: 140, step: 0.1, val: 137.5, span: 310, size: 20,
    why: 'Real sunflowers turn each new seed by the same angle. One special angle packs them with no gaps.',
    lines: (v) => [['Turn  ', v, ' × n'], ['Move out  11.5 × sqrt(n)']],
    fact: (v) => (Math.abs(v - 137.5) < 0.05 ? '137.5° is the golden angle. No two seeds ever line up.' : 'At ' + v + '° the seeds line up into arms and leave gaps.'),
    ask: 'Slide the angle a tiny bit. How many arms can you count at 135°?',
    make: (v, t) => { const o = []; for (let n = 1; n <= 150; n++) o.push({ ...polar(11.5 * Math.sqrt(n), v * n + t * 2), e: n % 5 ? '🌻' : '🌼' }); return o; } },
  { name: 'Petals', idea: 'What cos does', bg: '#FFD6DC', knob: 'petals', min: 1, max: 7, step: 1, val: 3, span: 290, size: 20,
    why: 'cos swings between 1 and -1. Use it for the distance and the emojis swing out and back in, drawing petals.',
    lines: (v) => [['Move out  100 × cos(', v, ' × turn)'], ['Turn  3 × n']],
    fact: (v) => 'This flower has ' + (v % 2 ? v : 2 * v) + (v === 1 ? ' petal.' : ' petals.'),
    ask: 'Count the petals for 3, then for 4. Can you find the rule for odd and even numbers?',
    make: (v, t) => { const o = []; for (let n = 1; n <= 120; n++) o.push({ ...polar(120 * Math.cos(v * 3 * n * RAD), 3 * n + t * 5), e: ['🌸', '🌺', '🌷'][n % 3] }); return o; } },
  { name: 'Shell', idea: 'Multiplying again and again', bg: '#FFB38A', knob: 'growth', min: 1.03, max: 1.09, step: 0.01, val: 1.07, span: 290, size: 16,
    why: 'Adding the same amount makes an even spiral. Multiplying by the same amount makes a shell that keeps opening up.',
    lines: (v) => [['Move out and grow  8 × ', v, ' ^ n'], ['Turn  20 × n']],
    fact: (v) => 'Each shell is ' + Math.round((v - 1) * 100) + '% bigger and further out than the one before.',
    ask: 'After 30 steps, how many times bigger is the last shell than the first?',
    make: (v, t) => { const o = []; for (let n = 1; n <= 30; n++) o.push({ ...polar(8 * v ** n, 20 * n + t * 6), s: 0.3 * v ** n, e: '🐚' }); return o; } },
  { name: 'Checkerboard', idea: 'Remainders', bg: '#9EF0B1', knob: 'divide by', min: 2, max: 5, step: 1, val: 2, span: 300, size: 26,
    why: 'Add the row and the column, divide, and keep only what is left over. The remainder picks the emoji.',
    lines: (v) => [['Pick emoji  (row + column) % ', v, ''], ['Move  34 × column, 34 × row']],
    fact: (v) => 'Dividing by ' + v + ' can leave ' + v + ' different remainders, so ' + v + ' emojis take turns.',
    ask: 'Why do the stripes always run diagonally? What stays the same along a stripe?',
    make: (v, t) => { const o = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const k = (r + c) % v; o.push({ x: (c - 3.5) * 34, y: (r - 3.5) * 34, a: 0.18 * Math.sin(t * 2 + k * 2), e: ['🐸', '🌸', '🍄', '🐞', '⭐'][k] }); } return o; } },
  { name: 'Wave knot', idea: 'Two waves at once', bg: '#2A2A52', knob: 'speed', min: 1, max: 5, step: 1, val: 3, span: 290, size: 18,
    why: 'One sin wave moves the emojis left and right. A second one moves them up and down. Together they tie a knot.',
    lines: (v) => [['Move right  100 × sin(', v, ' × n)'], ['Move down  100 × sin(2 × n)']],
    fact: (v) => (v === 2 ? 'Both waves run at the same speed, so the knot opens into a simple loop.' : 'The sideways wave runs ' + v + ' times while the other runs 2.'),
    ask: 'What happens when both waves have the same speed? Try 2.',
    make: (v, t) => { const o = []; for (let n = 1; n <= 90; n++) o.push({ x: 115 * Math.sin(v * 4 * n * RAD + t / 3), y: 115 * Math.sin(2 * 4 * n * RAD), e: n % 2 ? '🦋' : '✨' }); return o; } },
  { name: 'Flower lei', idea: 'Weaving with waves', bg: '#F6EAE0', knob: 'weave', min: 0, max: 60, step: 1, val: 32, span: 400, size: 46,
    why: 'Three strings of flowers ride the same sin wave, each a third of a wave behind the last. They keep crossing, and that makes a braid.',
    lines: (v) => [['Weave  24 × sin(', v, ' × n - 120 × string)'], ['Turn  8.5 × n'], ['On top  the string nearest the front']],
    fact: (v) => (v ? 'The braid repeats every ' + tidy(360 / v) + ' flowers.' : 'With no weave, the three strings just hang side by side.'),
    ask: 'Slide weave down to 0 and the braid comes undone. Which number makes the braid repeat every 10 flowers?',
    make: (v, t) => {
      const o = [], breeze = 2 * Math.sin(t);
      for (let n = 0; n < 25; n++) for (let layer = 1; layer <= 3; layer++) {
        const string = layer + Math.round(v * n / 120), turn = 8.5 * (12 - n), out = 135 + 24 * Math.sin((v * n - 120 * string) * RAD);
        const x = -out * Math.sin(turn * RAD), y = out * Math.cos(turn * RAD) + 95 * Math.cos(turn * RAD) - 125, a = breeze * RAD;
        o.push({ x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a), a: (turn - 90 + breeze) * RAD, e: ['🌷', '🌼', '💮'][string % 3] });
      }
      return o;
    } },
  { name: 'Aloha shirt', idea: 'Waves that start late', bg: '#F3DCC3', knob: 'shift', min: 0, max: 360, step: 10, val: 140, span: 340, size: 38,
    why: 'Every garland rides the same sin wave, but each one starts it a little later than its neighbor. They drift together and apart.',
    lines: (v) => [['Move right  54 × garland + 20 × sin(18 × n + ', v, ' × garland)'], ['Move down  25 × n']],
    fact: (v) => (v % 360 === 0 ? 'No shift, so all the garlands dance together.' : v === 180 ? 'Half a wave apart: when one goes left, the next goes right.' : 'Each garland starts its wave ' + v + '° after the one beside it.'),
    ask: 'Try 0, then 180. Why does 360 look just like 0?',
    make: (v, t) => { const o = []; for (let n = 0; n < 16; n++) for (let k = 0; k < 10; k++) o.push({ x: 54 * (k - 4.5) + 20 * Math.sin((18 * n + v * k) * RAD - t * 0.8), y: 25 * (n - 7.5), a: (n % 2 ? 30 : -30) * RAD, e: n % 4 === 3 && k % 5 === 3 ? '💛' : ['💮', '🧄', '🍁', '🌿', '🌼'][k % 5] }); return o; } },
];

const $ = (id) => document.getElementById(id);
const vals = G.map((g) => g.val), thumbs = [];
let pick = 0, n = 7;

function text(tag, value) { const el = document.createElement(tag); el.textContent = value; return el; }

function show() {
  const g = G[pick], v = vals[pick];
  $('stage').style.background = g.bg;
  $('hero').setAttribute('aria-label', 'The ' + g.name + ' pattern with ' + g.knob + ' set to ' + v);
  for (const k of ['idea', 'name', 'why', 'ask']) $(k).textContent = g[k];
  $('fact').textContent = g.fact(v);
  $('knob-name').textContent = g.knob;
  $('knob-value').textContent = v;
  $('formula').replaceChildren(...g.lines(v).map(([a, b, c]) => {
    const line = text('span', a);
    if (b !== undefined) line.append(text('b', b), c);
    return line;
  }));
  thumbs.forEach((t, i) => t.button.setAttribute('aria-pressed', i === pick));
}
function choose(i) {
  pick = i;
  const g = G[i];
  Object.assign($('knob'), { min: g.min, max: g.max, step: g.step });
  $('knob').value = vals[i];
  show();
}
function count(to) {
  n = to;
  $('nth').value = n;
  document.querySelectorAll('[data-n]').forEach((el) => { el.textContent = n; });
  $('move').textContent = 10 * n;
  $('turn').textContent = 25 * n;
  $('spiral').setAttribute('aria-label', 'A spiral of strawberries with number ' + n + ' marked');
}

G.forEach((g, i) => {
  const button = document.createElement('button'), canvas = document.createElement('canvas'), label = document.createElement('span');
  button.type = 'button';
  button.className = 'pick';
  button.style.background = g.bg;
  canvas.setAttribute('aria-hidden', 'true');
  label.append(text('strong', g.name), g.idea);
  button.append(canvas, label);
  button.onclick = () => { takeOver(); choose(i); };
  thumbs.push({ button, canvas });
  $('picks').append(button);
});
function set(v) {
  const g = G[pick], steps = Math.round((v - g.min) / g.step);
  vals[pick] = Math.min(g.max, Math.max(g.min, tidy(g.min + steps * g.step)));
  $('knob').value = vals[pick];
  show();
}
// Until someone takes over, the first pattern changes by itself to show what the number does.
let demo = true, held = null;
function takeOver() { demo = false; $('drag').hidden = true; $('fact').setAttribute('aria-live', 'polite'); }
$('knob').oninput = (e) => { takeOver(); set(+e.target.value); };
$('surprise').onclick = () => {
  takeOver();
  const g = G[pick], old = vals[pick], steps = Math.round((g.max - g.min) / g.step);
  while (vals[pick] === old) set(g.min + Math.floor(Math.random() * (steps + 1)) * g.step);
};
// Dragging sideways on the picture turns the same knob. Up and down still scrolls the page.
$('hero').onpointerdown = (e) => {
  if (e.button) return;
  held = { x: e.clientX, from: vals[pick] };
  $('hero').setPointerCapture(e.pointerId);
};
$('hero').onpointermove = (e) => {
  if (!held || Math.abs(e.clientX - held.x) < 4) return;
  if (demo) takeOver();
  const g = G[pick];
  set(held.from + (e.clientX - held.x) / $('hero').clientWidth * 1.4 * (g.max - g.min));
};
$('hero').onpointerup = $('hero').onpointercancel = () => { held = null; };
$('nth').oninput = (e) => count(+e.target.value);
$('next').onclick = () => count(n % 15 + 1);
choose(0);
$('fact').setAttribute('aria-live', 'off');
count(7);

const still = matchMedia('(prefers-reduced-motion: reduce)');
let last = 0, t = 0;
function frame(now) {
  if (!still.matches && last) t += Math.min(50, now - last) / 1000;
  last = now;
  if (demo && !held && !still.matches) {
    const g = G[pick], v = g.min + (g.max - g.min) * (0.5 + 0.5 * Math.cos(t * 0.7));
    if (Math.abs(v - vals[pick]) > g.step * 0.6) set(v);
  }
  const g = G[pick], spiral = [];
  paint($('hero'), g.make(vals[pick], t), g.span, g.size);
  G.forEach((x, i) => paint(thumbs[i].canvas, x.make(vals[i], t), x.span * 1.05, x.size));
  for (let k = 1; k <= 15; k++) spiral.push({ ...polar(10 * k, 25 * k), e: '🍓', o: k <= n ? 1 : 0.16, ...(k === n ? { ring: 15, fill: '#FFE04D' } : {}) });
  paint($('spiral'), spiral, 350, 22);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// The explain pane: real screenshots, one for each number.
const follow = [...$('follow').querySelectorAll('button')], shots = [...$('explain-shots').children];
follow.forEach((button, i) => {
  button.onclick = () => {
    follow.forEach((b) => b.setAttribute('aria-pressed', b === button));
    shots.forEach((shot, k) => { shot.hidden = k !== i; });
    $('answer').textContent = `40 × ${i + 1} = ${40 * (i + 1)}, so emoji ${i + 1} turns ${40 * (i + 1)}° clockwise.`;
  };
});
