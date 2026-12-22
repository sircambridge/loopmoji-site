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
  button.onclick = () => choose(i);
  thumbs.push({ button, canvas });
  $('picks').append(button);
});
$('knob').oninput = (e) => { vals[pick] = +e.target.value; show(); };
$('nth').oninput = (e) => count(+e.target.value);
$('next').onclick = () => count(n % 15 + 1);
choose(0);
count(7);

const still = matchMedia('(prefers-reduced-motion: reduce)');
let last = 0, t = 0;
function frame(now) {
  if (!still.matches && last) t += Math.min(50, now - last) / 1000;
  last = now;
  const g = G[pick], spiral = [];
  paint($('hero'), g.make(vals[pick], t), g.span, g.size);
  G.forEach((x, i) => paint(thumbs[i].canvas, x.make(vals[i], t), x.span * 1.05, x.size));
  for (let k = 1; k <= 15; k++) spiral.push({ ...polar(10 * k, 25 * k), e: '🍓', o: k <= n ? 1 : 0.16, ...(k === n ? { ring: 15, fill: '#FFE04D' } : {}) });
  paint($('spiral'), spiral, 350, 22);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// The demo is a few megabytes, so it only loads when asked for. Phones get the full page.
$('start').onclick = (e) => {
  if (innerWidth < 700) return;
  e.preventDefault();
  const app = document.createElement('iframe');
  app.src = e.currentTarget.href;
  app.title = 'Loopmoji';
  $('phone').replaceChildren(app);
  app.focus();
};
