// Heights across the paper, from the distant peaks down to the foreground.
// The order in which ranges are added keeps the valley open at every layer count.
const ridges = [
  [108, 82, 125, 105, 155, 142, 156, 106, 149, 144, 158, 132, 153, 121, 134, 94, 126],
  [139, 123, 144, 157, 163, 151, 163, 177, 169, 153, 179, 138, 154, 124, 113, 136, 117],
  [111, 129, 163, 157, 172, 195, 188, 203, 185, 197, 201, 208, 195, 165, 147, 137, 97],
  [168, 142, 162, 192, 189, 200, 192, 210, 210, 191, 174, 179, 151, 158, 144, 166, 141],
  [145, 167, 161, 184, 172, 186, 213, 228, 221, 244, 230, 223, 205, 212, 205, 187, 177],
  [228, 234, 239, 252, 240, 242, 260, 242, 238, 219, 212, 194, 202, 176, 159, 158, 137],
  [237, 208, 198, 211, 226, 224, 213, 239, 245, 261, 257, 272, 251, 223, 213, 200, 183],
  [160, 182, 201, 204, 236, 247, 252, 263, 269, 283, 294, 305, 300, 304, 267, 247, 202],
  [277, 315, 310, 328, 303, 303, 288, 284, 275, 257, 258, 247, 221, 214, 186, 197, 177],
  [282, 268, 247, 254, 261, 281, 275, 300, 297, 315, 327, 340, 329, 306, 305, 298, 301],
  [345, 356, 382, 388, 393, 382, 369, 338, 328, 312, 295, 293, 281, 274, 262, 243, 223],
  [232, 238, 256, 278, 299, 301, 318, 337, 344, 347, 364, 371, 382, 379, 365, 356, 351],
];
const order = [0, 4, 8, 11, 10, 5, 7, 2, 9, 3, 6, 1];

// Give each ridge a repeatable seed, so changing ink or adding a layer
// leaves the other silhouettes in place.
function noise(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function contour(depth: number) {
  const random = noise(10453 + depth * 233);
  let points = ridges[depth];
  let roughness = 24 - depth * 1.1;
  for (let i = 0; i < 6; i++) {
    const next = [points[0]];
    for (let j = 1; j < points.length; j++) {
      const y = (points[j - 1] + points[j]) / 2;
      next.push(y + (random() - 0.5) * roughness, points[j]);
    }
    roughness *= 0.65;
    points = next;
  }
  // Distant trees merge into the ridge, individual trees mark the near slopes.
  const trees = Math.max(0, depth - 4) ** 2 * 0.18;
  const path = points.map((y, i) => {
    const x = Math.round((7600 * i) / (points.length - 1)) / 10;
    return `${x} ${Math.round((y - trees * random() ** 4) * 10) / 10}`;
  });
  return `<path d="M${path.join(' ')} V400H0Z"/>`;
}

// A pair of ragged silhouettes, used at different heights along the tree line.
function pine(id: number) {
  const random = noise(id + 574);
  const branches = (side: number) => {
    let path = 'M0 0';
    for (let i = 2; i <= 82; i += 3) {
      const spread = (2 + i * 0.2) * (0.6 + random() * 0.55);
      path += `L${Math.round(spread * side)} ${i + Math.round(spread * 0.38)}L${Math.round(spread * side * 0.4)} ${i}`;
    }
    return `${path}L0 88Z`;
  };
  return `<g id="pine${id}"><path d="M0 0L1.5 100H-1.5Z"/><path d="${branches(-1)} ${branches(1)}"/></g>`;
}

function forest() {
  const random = noise(433);
  const trees = [];
  const slope = ridges[ridges.length - 1];
  for (let x = 0; x < 760; x += 1 + random() * 3.5) {
    const index = (x / 760) * (slope.length - 1);
    const i = Math.floor(index);
    const y = slope[i] + (slope[i + 1] - slope[i]) * (index - i) + 8;
    const h = 12 + random() ** 3 * (17 + Math.max(0, 62 - x * 0.25));
    trees.push(
      `<use xlink:href="#pine${i % 2}" transform="translate(${Math.round(x)} ${Math.round(y - h)}) scale(${(h / 100).toFixed(2)})"/>`,
    );
  }
  return trees.join('');
}

const flock = [
  [218, 78, 0.65, 14],
  [241, 64, 0.85, -9],
  [269, 91, 0.45, 20],
  [287, 78, 0.5, 10],
  [180, 63, 0.4, -5],
  [272, 45, 0.55, -18],
];

interface Inks {
  paper: string;
  distant: string;
  near: string;
  ink: string;
  sun: string;
}

function landscape(layers: number, { paper, distant, near, ink, sun }: Inks) {
  const ranges = order
    .slice(0, layers)
    .sort((a, b) => a - b)
    .map((depth) => {
      const opacity = 0.15 + depth * 0.077;
      const colour = depth < 9 ? distant : depth === 11 ? ink : near;
      const fade = depth === 11 ? 1 : depth < 9 ? 0.27 : 0.66;
      return `<linearGradient id="r${depth}" x2="0" y2="1">
      <stop stop-color="${colour}" stop-opacity="${opacity}"/>
      <stop offset=".7" stop-color="${colour}" stop-opacity="${opacity * fade}"/>
    </linearGradient>
    <defs><g id="p${depth}">${contour(depth)}${depth === 11 ? forest() : ''}</g></defs>
    <use xlink:href="#p${depth}" fill="${paper}"/>
    <use xlink:href="#p${depth}" fill="url(#r${depth})"/>`;
    });
  return `<defs>${pine(0)}${pine(1)}
    <path id="bird" d="M-12 -6Q-4 -6 0 0Q4 -5 10 -4Q5 -4 0 2Q-4 -4 -12 -6"/>
    </defs>
  <rect width="760" height="400" fill="${paper}"/>
  <circle cx="510" cy="107" r="65" fill="${sun}"/>
  <g fill="${ink}">${flock.map(([x, y, s, r]) => `<use xlink:href="#bird" transform="translate(${x} ${y}) scale(${s}) rotate(${r})"/>`).join('')}</g>
  ${ranges.join('')}`;
}

export const forms = ['Ridge', 'Fold', 'Spool', 'Loom'] as const;
export type PrintForm = (typeof forms)[number];

export const initialLayers = 8;

function impression(form: PrintForm, t: number) {
  if (form === 'Fold') {
    // A strip of paper with three creases. Each impression follows the same folds from a
    // slightly different point on the cut edge, bringing the silhouette into perspective.
    const x = 98 + 166 * t;
    return `M ${x} ${245 + 26 * t}
      L ${x + 142} ${88 - 14 * t}
      Q ${x + 154} ${74 - 14 * t} ${x + 161} ${91 - 14 * t}
      L ${x + 222} ${239 + 16 * t}
      Q ${x + 229} ${257 + 16 * t} ${x + 243} ${242 + 16 * t}
      L ${x + 385} ${84 + 26 * t}`;
  }
  if (form === 'Spool') {
    const rx = 90 + 36 * Math.sin(Math.PI * t);
    const cx = 265 + t * 226;
    const cy = 230 - t * 107;
    return `M ${cx - rx} ${cy}
      a ${rx} 83 -25 1 0 ${rx * 2} 0
      a ${rx} 83 -25 1 0 ${-rx * 2} 0 Z`;
  }
  const y = 106 + t * 140;
  return `M 70 ${y}
    C 153 ${y} 156 ${276 - 115 * t} 238 ${276 - 115 * t}
    S 331 ${66 + 132 * t} 403 ${66 + 132 * t}
    S 496 ${282 - 124 * t} 561 ${282 - 124 * t}
    S 635 ${y - 20} 690 ${y - 20}`;
}

function geometry(form: PrintForm, layers: number, ground: string, line: string, label: string) {
  const paths = Array.from({ length: layers }, (_, i) => {
    const path = impression(form, i / (layers - 1));
    return `<path d="${path}"/>`;
  }).join('');
  return `
    <rect width="760" height="400" fill="${ground}"/>
    <g fill="none" stroke="${line}" stroke-width="${(form === 'Spool' ? 48 : 70) / layers}" stroke-linejoin="round">${paths}</g>
    <g fill="${line}">
      <text x="27" y="351" font-family="Georgia,serif" font-size="52" letter-spacing="-2.7">${form}</text>
      <path d="M28 365H732" fill="none" stroke="${line}" stroke-opacity=".55"/>
      <g font-family="monospace" font-size="10" letter-spacing=".75">
        <text x="28" y="383">DHATU PRINT STUDIO</text>
        <text x="732" y="383" text-anchor="end">${label.toUpperCase()} / ${layers} LAYERS</text>
      </g>
    </g>
  `;
}

export function artwork(form: PrintForm, layers: number, label: string, inks: Inks) {
  const drawing = form === 'Ridge' ? landscape(layers, inks) : geometry(form, layers, inks.distant, inks.paper, label);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="760" height="400" viewBox="0 0 760 400">
    <title>${form} in ${label}, ${layers} layers</title>
    ${drawing}
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <rect width="100%" height="100%" fill="none" opacity=".42" filter="url(#grain)" style="mix-blend-mode:overlay"/>
  </svg>`;
}
