/**
 * A tiny WebGL2 point-cloud renderer for the hero specimen. Two scenes share it:
 * - `hopf`: the Hopf fibration of the 3-sphere, rotating in 4D and stereographically projected.
 * - `attractor`: particles flowing along the Aizawa strange attractor, integrated on the CPU.
 * Colours come from one runtime primary (see `palette.ts`); nothing is fetched.
 */
import { type Roles, rolesToRgb } from './palette';

export type Scene = 'hopf' | 'attractor';

export interface CosmosOptions {
  /** A faint, slow, oversized rendering for use behind content. */
  ambient?: boolean;
}

export interface Cosmos {
  setRoles(roles: Roles, dark: boolean, animate: boolean): void;
  setPointer(x: number, y: number): void;
  /** Where the scene's centre sits, in clip space (-1..1). */
  setCenter(x: number, y: number): void;
  setRunning(running: boolean): void;
  resize(): void;
  destroy(): void;
}

const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;
in vec3 vColor;
in float vAlpha;
in float vSoft;
uniform float uDark;
uniform float uAlpha;
out vec4 fragColor;
void main() {
  float d = length(gl_PointCoord * 2.0 - 1.0);
  if (d > 1.0) discard;
  float disc = 1.0 - smoothstep(1.0 - vSoft, 1.0, d);
  float core = exp(-d * d * 9.0) * uDark * 0.55;
  float a = clamp((disc + core) * vAlpha, 0.0, 1.0) * uAlpha;
  fragColor = vec4(vColor * (1.0 + core * 0.6) * a, a);
}`;

/** Camera, depth of field and colour mixing shared by both scenes. */
const COMMON = /* glsl */ `
uniform float uTime;
uniform vec2 uTilt;
uniform float uPx;
uniform float uDark;
uniform float uScale;
uniform float uAspect;
uniform vec2 uCenter;
uniform vec3 uCore, uPrimary, uAnalog, uDust;
out vec3 vColor;
out float vAlpha;
out float vSoft;
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
vec3 role(float r) {
  return r < 0.5 ? uCore : r < 1.5 ? uPrimary : r < 2.5 ? uAnalog : uDust;
}
// Projects a point in roughly unit space; returns depth-of-field amount.
float place(vec3 q, float size, float blur) {
  q.yz = rot(-0.42 + uTilt.y) * q.yz;
  q.xz = rot(uTilt.x) * q.xz;
  float f = 3.4 / (4.0 - q.z);
  vec2 s = q.xy * f * uScale;
  // Keep the scene round on non-square canvases.
  s = uAspect > 1.0 ? vec2(s.x / uAspect, s.y) : vec2(s.x, s.y * uAspect);
  gl_Position = vec4(s + uCenter, -q.z * 0.2, 1.0);
  float dof = clamp(abs(q.z + 0.05) / 1.1, 0.0, 1.0);
  dof *= dof;
  gl_PointSize = (size + blur * dof) * f * uPx;
  vSoft = mix(0.45, 1.0, dof);
  return dof;
}`;

const HOPF = /* glsl */ `#version 300 es
in vec4 aSeed;  // eta, phi, psi, random
in vec2 aMeta;  // colour role, brightness
${COMMON}
void main() {
  float t = uTime;
  // Each torus breathes a little; particles stream along their fibre.
  float eta = aSeed.x + 0.07 * sin(t * 0.26 + aSeed.x * 4.0);
  float psi = aSeed.z + t * (0.07 + 0.03 * aSeed.w);
  float phi = aSeed.y + t * 0.015;
  vec4 p = vec4(cos(eta) * cos(psi + phi), cos(eta) * sin(psi + phi), sin(eta) * cos(psi), sin(eta) * sin(psi));
  // Slow 4D rotation: the XW turn makes the tori fold through themselves (~26 s cycle).
  p.xw = rot(t * 0.24) * p.xw;
  p.yz = rot(0.55) * p.yz;
  p.zw = rot(0.4 + t * 0.05) * p.zw;
  // Bounded stereographic projection: the denominator never reaches zero.
  vec3 q = p.xyz / (1.5 - p.w) * 0.95;
  float r = length(q);
  float dof = place(q, 1.3 + aMeta.y * 1.4, 7.0);
  vColor = role(aMeta.x);
  vAlpha = (0.35 + 0.65 * aMeta.y) / (1.0 + 2.5 * dof) * smoothstep(1.9, 1.15, r) * mix(1.0, 0.42, uDark);
}`;

const ATTRACTOR = /* glsl */ `#version 300 es
in vec4 aPos;   // x, y, z, speed (one ring-buffer slot of past positions per particle count)
in vec2 aMeta;  // random, brightness
uniform float uHead;
uniform float uSlots;
uniform float uCount;
${COMMON}
void main() {
  // 0 at the particle's head, 1 at the tail of its trail.
  float slot = floor(float(gl_VertexID) / uCount);
  float age = mod(uHead - slot + uSlots, uSlots) / uSlots;
  vec3 p = aPos.xyz - vec3(0.0, 0.0, 0.65);
  // Stand the vortex axis upright, then turn it slowly.
  vec3 q = vec3(p.x, p.z, p.y) * 0.78;
  q.xz = rot(uTime * 0.06) * q.xz;
  float dof = place(q, (1.0 + aMeta.y * 1.3) * mix(1.0, 0.45, age), 3.0);
  float speed = clamp(aPos.w / 2.4, 0.0, 1.0);
  float axis = 1.0 - clamp(length(p.xy) / 1.1, 0.0, 1.0);
  vec3 c = mix(uDust, uPrimary, smoothstep(0.1, 0.6, speed));
  c = mix(c, uAnalog, smoothstep(0.0, 1.2, p.z + 0.3) * 0.6);
  c = mix(c, uCore, axis * axis * 0.85);
  vColor = c;
  float fade = pow(1.0 - age, 1.6);
  vAlpha = (0.35 + 0.65 * aMeta.y) * fade / (1.0 + 2.0 * dof) * mix(1.0, 0.5, uDark);
}`;

function compile(gl: WebGL2RenderingContext, vertex: string): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

function attribute(gl: WebGL2RenderingContext, program: WebGLProgram, name: string, data: Float32Array, size: number) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, name);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  return buffer;
}

/** Three nested tori of 16 fibres each, plus a faint halo. */
function hopfSeeds(count: number) {
  const seed = new Float32Array(count * 4);
  const meta = new Float32Array(count * 2);
  const tori = [0.31, 0.64, 0.99];
  const filaments = Math.floor(count * 0.86);
  for (let i = 0; i < count; i++) {
    const halo = i >= filaments;
    const torus = i % 3;
    const fibre = Math.floor(Math.random() * 16);
    const jitter = halo ? 0.12 : 0.012;
    seed[i * 4] = halo ? Math.random() * 1.45 + 0.05 : tori[torus] + (Math.random() - 0.5) * jitter;
    seed[i * 4 + 1] = halo
      ? Math.random() * Math.PI * 2
      : (fibre / 16) * Math.PI * 2 + (Math.random() - 0.5) * jitter * 2;
    seed[i * 4 + 2] = Math.random() * Math.PI * 2;
    seed[i * 4 + 3] = Math.random();
    meta[i * 2] = halo ? 3 : torus;
    meta[i * 2 + 1] = halo ? Math.random() * 0.4 : Math.random() < 0.1 ? 1 : Math.random() * 0.7;
  }
  return { seed, meta };
}

// Aizawa attractor.
const A = 0.95;
const B = 0.7;
const C = 0.6;
const D = 3.5;
const E = 0.25;
const F = 0.1;
function aizawa(x: number, y: number, z: number, out: number[]) {
  out[0] = (z - B) * x - D * y;
  out[1] = D * x + (z - B) * y;
  out[2] = C + A * z - (z * z * z) / 3 - (x * x + y * y) * (1 + E * z) + F * z * x * x * x;
}

class Flow {
  readonly data: Float32Array;
  private readonly k = [0, 0, 0];
  constructor(readonly count: number) {
    this.data = new Float32Array(count * 4);
    // Random starts inside a ball land on the attractor at different phases, so the whole surface fills.
    for (let i = 0; i < count; i++) {
      const r = Math.cbrt(Math.random()) * 1.4;
      const t = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      this.data[i * 4] = r * Math.sqrt(1 - u * u) * Math.cos(t);
      this.data[i * 4 + 1] = r * Math.sqrt(1 - u * u) * Math.sin(t);
      this.data[i * 4 + 2] = 0.6 + r * u;
    }
    for (let step = 0; step < 320; step++) this.step(0.025);
  }
  step(dt: number) {
    const { data, k, count } = this;
    for (let i = 0; i < count; i++) {
      const o = i * 4;
      const x = data[o];
      const y = data[o + 1];
      const z = data[o + 2];
      aizawa(x, y, z, k);
      // Midpoint integration keeps the orbits stable at this step size.
      const mx = x + k[0] * dt * 0.5;
      const my = y + k[1] * dt * 0.5;
      const mz = z + k[2] * dt * 0.5;
      aizawa(mx, my, mz, k);
      data[o] = x + k[0] * dt;
      data[o + 1] = y + k[1] * dt;
      data[o + 2] = z + k[2] * dt;
      data[o + 3] = Math.hypot(k[0], k[1], k[2]);
      if (!Number.isFinite(data[o]) || Math.abs(data[o + 2]) > 4) {
        data[o] = Math.random() - 0.5;
        data[o + 1] = Math.random() - 0.5;
        data[o + 2] = Math.random();
      }
    }
  }
}

export function createCosmos(canvas: HTMLCanvasElement, scene: Scene, options: CosmosOptions = {}): Cosmos | null {
  const ambient = options.ambient ?? false;
  const look = ambient
    ? { scale: 0.62, alpha: 0.32, speed: 0.6, density: 0.7, px: 0.75 }
    : { scale: 1, alpha: 1, speed: 1, density: 1, px: 1 };
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = compile(gl, scene === 'hopf' ? HOPF : ATTRACTOR);
  if (!program) return null;
  const compact = window.matchMedia('(max-width: 639px)').matches || navigator.hardwareConcurrency <= 4;
  // The context only ever holds this one program, so bind it once. (Not a React hook.)
  const bind = gl.useProgram.bind(gl);
  bind(program);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buffers: WebGLBuffer[] = [];
  let count: number;
  let flow: Flow | undefined;
  let flowBuffer: WebGLBuffer | undefined;
  let heads = 0;
  let head = 0;
  let frames = 0;
  const SLOTS = 28;
  if (scene === 'hopf') {
    count = Math.round((compact ? 6000 : 10000) * look.density);
    const { seed, meta } = hopfSeeds(count);
    buffers.push(attribute(gl, program, 'aSeed', seed, 4), attribute(gl, program, 'aMeta', meta, 2));
  } else {
    heads = Math.round((compact ? 2200 : 3600) * look.density);
    count = heads * SLOTS;
    flow = new Flow(heads);
    // Seed the trails with real history so the first frame already shows streaks.
    const history = new Float32Array(count * 4);
    for (let slot = 0; slot < SLOTS; slot++) {
      flow.step(0.0075);
      history.set(flow.data, slot * heads * 4);
    }
    head = SLOTS - 1;
    flowBuffer = attribute(gl, program, 'aPos', history, 4);
    gl.bufferData(gl.ARRAY_BUFFER, history, gl.DYNAMIC_DRAW);
    const meta = new Float32Array(count * 2);
    for (let i = 0; i < heads; i++) {
      const bright = Math.random() < 0.08 ? 1 : Math.random() * 0.6;
      const random = Math.random();
      for (let slot = 0; slot < SLOTS; slot++) {
        meta[(slot * heads + i) * 2] = random;
        meta[(slot * heads + i) * 2 + 1] = bright;
      }
    }
    buffers.push(flowBuffer, attribute(gl, program, 'aMeta', meta, 2));
  }

  const u = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    time: u('uTime'),
    tilt: u('uTilt'),
    px: u('uPx'),
    alpha: u('uAlpha'),
    scale: u('uScale'),
    aspect: u('uAspect'),
    center: u('uCenter'),
    dark: u('uDark'),
    core: u('uCore'),
    primary: u('uPrimary'),
    analog: u('uAnalog'),
    dust: u('uDust'),
    head: u('uHead'),
    slots: u('uSlots'),
    count: u('uCount'),
  };

  let roles: Roles | undefined;
  let target: Roles | undefined;
  let dark = 0;
  let running = false;
  let frame = 0;
  let last = 0;
  let time = 9;
  const center = [0, 0];
  const tilt = [0, 0];
  const pointer = [0, 0];

  function draw() {
    if (!gl || !roles) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    // Light emits on dark pages; on light pages particles are ink, so blend normally.
    if (dark) gl.blendFunc(gl.ONE, gl.ONE);
    else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(vao);
    const rgb = rolesToRgb(roles);
    gl.uniform1f(uniforms.time, time);
    gl.uniform2f(uniforms.tilt, tilt[0], tilt[1]);
    // The foreground fits its square; the backdrop is sized by the long side so it spans the hero.
    const aspect = canvas.width / Math.max(1, canvas.height);
    const span = ambient ? Math.max(aspect, 1 / aspect) : 1;
    const side = ambient ? Math.max(canvas.width, canvas.height) : Math.min(canvas.width, canvas.height);
    gl.uniform1f(uniforms.px, (side / 448) * look.px);
    gl.uniform1f(uniforms.alpha, look.alpha);
    gl.uniform1f(uniforms.scale, look.scale * span);
    gl.uniform1f(uniforms.aspect, aspect);
    gl.uniform2f(uniforms.center, center[0], center[1]);
    gl.uniform1f(uniforms.dark, dark);
    gl.uniform3fv(uniforms.core, rgb.core);
    gl.uniform3fv(uniforms.primary, rgb.primary);
    gl.uniform3fv(uniforms.analog, rgb.analog);
    gl.uniform3fv(uniforms.dust, rgb.dust);
    gl.uniform1f(uniforms.head, head);
    gl.uniform1f(uniforms.slots, SLOTS);
    gl.uniform1f(uniforms.count, heads);
    gl.drawArrays(gl.POINTS, 0, count);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    time += dt * look.speed;
    const ease = 1 - Math.exp(-dt * 3);
    tilt[0] += (pointer[0] - tilt[0]) * ease;
    tilt[1] += (pointer[1] - tilt[1]) * ease;
    if (roles && target) roles = lerpRoles(roles, target, 1 - Math.exp(-dt * 7));
    if (flow && flowBuffer) {
      flow.step(dt * 0.22 * look.speed);
      // Record a trail sample every other frame; only the newest slot is uploaded.
      if (++frames % 2 === 0) {
        head = (head + 1) % SLOTS;
        gl?.bindBuffer(gl.ARRAY_BUFFER, flowBuffer);
        gl?.bufferSubData(gl.ARRAY_BUFFER, head * heads * 16, flow.data);
      }
    }
    draw();
  }

  return {
    setRoles(next, isDark, animate) {
      dark = isDark ? 1 : 0;
      target = next;
      if (!roles || !animate || !running) roles = next;
      if (!running) draw();
    },
    setCenter(x, y) {
      center[0] = x;
      center[1] = y;
      if (!running) draw();
    },
    setPointer(x, y) {
      const reach = ambient ? 0.4 : 1;
      pointer[0] = x * 0.35 * reach;
      pointer[1] = y * 0.22 * reach;
    },
    setRunning(next) {
      if (next === running) return;
      running = next;
      cancelAnimationFrame(frame);
      last = 0;
      if (running) frame = requestAnimationFrame(tick);
      else if (target) {
        roles = target;
        draw();
      }
    },
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * dpr);
      const height = Math.round(canvas.clientHeight * dpr);
      if (width === canvas.width && height === canvas.height) return;
      canvas.width = width;
      canvas.height = height;
      if (!running) draw();
    },
    destroy() {
      cancelAnimationFrame(frame);
      for (const buffer of buffers) gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    },
  };
}

function lerpRoles(a: Roles, b: Roles, t: number): Roles {
  const mix = (x: [number, number, number], y: [number, number, number]) =>
    x.map((v, i) => v + (y[i] - v) * t) as [number, number, number];
  return {
    core: mix(a.core, b.core),
    primary: mix(a.primary, b.primary),
    analog: mix(a.analog, b.analog),
    dust: mix(a.dust, b.dust),
  };
}
