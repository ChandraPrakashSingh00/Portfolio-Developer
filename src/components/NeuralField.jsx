import { useEffect, useRef } from 'react';

const LINKS = 3; // each neuron is wired to its nearest neighbours in 3D
const MAX_SIGNALS = 46;
const SIGNAL_SPEED = 0.00034; // share of the cloud's radius a signal covers per ms
const REACH = 170; // how close the pointer has to be for neurons to reach out to it (px)
const SPIN = (Math.PI * 2) / 160000; // one full turn every 2⅔ minutes
const SCROLL_SPIN = 0.00055; // extra turn per px scrolled
const BUCKETS = 5; // depth bands, so lines and dots are drawn in a handful of batches

const lime = (alpha) => `rgba(184,255,0,${alpha})`;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** A soft lime glow, drawn once and stamped wherever a neuron or a signal lights up. */
function makeGlow() {
  const size = 96;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const g = sprite.getContext('2d');
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(236,255,190,1)');
  grad.addColorStop(0.14, 'rgba(204,255,77,0.85)');
  grad.addColorStop(0.42, 'rgba(184,255,0,0.2)');
  grad.addColorStop(1, 'rgba(184,255,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * Neurons scattered through a cylinder that turns about the vertical axis, so the near ones
 * drift one way and the far ones the other. Turning keeps 3D distances, so the wiring
 * (nearest neighbours) is worked out once per size.
 */
function buildNetwork(width, height) {
  const radius = width * 0.6 + 140;
  const halfHeight = height * 0.8;
  const count = Math.round(Math.min(165, Math.max(60, (width * height) / 8800)));

  const nodes = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const r = radius * Math.sqrt(0.06 + 0.94 * Math.random()); // even over the disc
    return {
      x: Math.cos(angle) * r,
      y: (Math.random() * 2 - 1) * halfHeight,
      z: Math.sin(angle) * r,
      size: 0.9 + Math.random() * 1.2,
      glow: 0,
      firedAt: -Infinity,
      links: [],
      // filled in by project() every frame
      px: 0,
      py: 0,
      scale: 1,
      depth: 0,
    };
  });

  const maxLength = radius * 0.4;
  const edges = [];
  nodes.forEach((node, i) => {
    nodes
      .map((other, j) => ({ j, d: Math.hypot(other.x - node.x, other.y - node.y, other.z - node.z) }))
      .filter(({ j, d }) => j !== i && d < maxLength)
      .sort((a, b) => a.d - b.d)
      .slice(0, LINKS)
      .forEach(({ j, d }) => {
        const other = nodes[j];
        if (node.links.some((link) => link.node === other)) return;
        node.links.push({ node: other, length: d });
        other.links.push({ node, length: d });
        edges.push([node, other]);
      });
  });

  return { nodes, edges, radius, camera: radius * 2.6 };
}

/**
 * The backdrop of every page: a slowly turning 3D neural network. Signals hop from neuron to
 * neuron, neurons near the pointer reach out to it and fire, and scrolling turns the whole
 * network a little. It stays fixed behind the content and starts below the navbar
 * (see .neural-field). Decoration only; with reduced motion it's a still drawing.
 */
export default function NeuralField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const glow = makeGlow();

    let network = { nodes: [], edges: [], radius: 1, camera: 1 };
    let signals = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let nextChain = 0;
    let lastPointerFire = 0;

    // the view: idle spin, plus easing toward the pointer and the scroll position
    let spin = Math.random() * Math.PI * 2;
    let yaw = spin;
    let pitch = -0.08;
    let pointer = null; // { x, y, at, moved }

    const project = () => {
      const { nodes, radius, camera } = network;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const cx0 = width / 2;
      const cy0 = height / 2;
      for (const n of nodes) {
        const x1 = n.x * cy - n.z * sy;
        const z1 = n.x * sy + n.z * cy;
        const y1 = n.y * cp - z1 * sp;
        const z2 = n.y * sp + z1 * cp;
        const scale = camera / (camera + z2);
        n.px = cx0 + x1 * scale;
        n.py = cy0 + y1 * scale;
        n.scale = scale;
        n.depth = clamp01((1 - z2 / radius) / 2); // 0 at the back, 1 at the front
      }
    };

    const fire = (node, now, hops, from = null) => {
      node.glow = 1;
      node.firedAt = now;
      if (hops <= 0) return;
      const options = node.links.filter((link) => link.node !== from);
      if (!options.length) return;
      const branches = Math.random() < 0.22 ? 2 : 1;
      const start = Math.floor(Math.random() * options.length);
      for (let i = 0; i < branches && i < options.length && signals.length < MAX_SIGNALS; i += 1) {
        const { node: to, length } = options[(start + i) % options.length];
        signals.push({ from: node, to, t: 0, hops: hops - 1, rate: SIGNAL_SPEED * network.radius / length });
      }
    };

    const step = (now, dt) => {
      // a new chain of thought starts somewhere in the front half every so often
      if (now > nextChain) {
        const front = network.nodes.filter((n) => n.depth > 0.45 && n.links.length);
        const seed = front[Math.floor(Math.random() * front.length)];
        if (seed) fire(seed, now, 4 + Math.floor(Math.random() * 5));
        nextChain = now + 260 + Math.random() * 520;
      }

      // view: idle spin + scroll turn + a gentle lean toward the pointer
      spin += SPIN * dt;
      const look = pointer && now - pointer.at < 4000 ? pointer : null;
      const targetYaw = spin + window.scrollY * SCROLL_SPIN + (look ? (look.x / width - 0.5) * 0.32 : 0);
      const targetPitch = -0.08 + (look ? (look.y / height - 0.5) * -0.16 : 0);
      const ease = 1 - Math.exp(-dt / 700);
      yaw += (targetYaw - yaw) * ease;
      pitch += (targetPitch - pitch) * ease;

      project();

      // a moving pointer sets off the neuron closest to it
      if (pointer?.moved && now - lastPointerFire > 140) {
        pointer.moved = false;
        let closest = null;
        let best = REACH * 0.55;
        for (const n of network.nodes) {
          const d = Math.hypot(n.px - pointer.x, n.py - pointer.y);
          if (d < best && now - n.firedAt > 1400) {
            best = d;
            closest = n;
          }
        }
        if (closest) {
          fire(closest, now, 3);
          lastPointerFire = now;
        }
      }

      const arrived = [];
      signals = signals.filter((s) => {
        s.t += dt * s.rate;
        if (s.t < 1) return true;
        arrived.push(s);
        return false;
      });
      arrived.forEach((s) => fire(s.to, now, s.hops, s.from));

      const fade = Math.exp(-dt / 650);
      for (const n of network.nodes) n.glow *= fade;
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      const { nodes, edges } = network;
      ctx.lineCap = 'round';

      // synapses, brighter the nearer they are
      const lines = Array.from({ length: BUCKETS }, () => []);
      for (const edge of edges) {
        const depth = (edge[0].depth + edge[1].depth) / 2;
        lines[Math.min(BUCKETS - 1, Math.floor(depth * BUCKETS))].push(edge);
      }
      lines.forEach((bucket, b) => {
        if (!bucket.length) return;
        const depth = (b + 0.5) / BUCKETS;
        ctx.lineWidth = 0.55 + depth * 0.75;
        ctx.strokeStyle = lime(0.025 + depth * depth * 0.13);
        ctx.beginPath();
        for (const [a, c] of bucket) {
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(c.px, c.py);
        }
        ctx.stroke();
      });

      // neurons near the pointer reach out to it
      const look = pointer && now - pointer.at < 2600 ? pointer : null;
      const strength = look ? clamp01(1 - (now - look.at - 1800) / 800) : 0;
      if (look && strength > 0) {
        ctx.lineWidth = 1;
        for (const n of nodes) {
          const d = Math.hypot(n.px - look.x, n.py - look.y);
          if (d > REACH) continue;
          const pull = 1 - d / REACH;
          ctx.strokeStyle = lime(pull * pull * (0.18 + n.depth * 0.32) * strength);
          ctx.beginPath();
          ctx.moveTo(n.px, n.py);
          ctx.lineTo(look.x, look.y);
          ctx.stroke();
          n.glow = Math.max(n.glow, pull * 0.45 * strength);
        }
      }

      // signals: a bright head with a fading trail along the synapse
      ctx.globalCompositeOperation = 'lighter';
      for (const { from, to, t } of signals) {
        const tail = Math.max(0, t - 0.38);
        const hx = from.px + (to.px - from.px) * t;
        const hy = from.py + (to.py - from.py) * t;
        const tx = from.px + (to.px - from.px) * tail;
        const ty = from.py + (to.py - from.py) * tail;
        const depth = from.depth + (to.depth - from.depth) * t;
        const scale = from.scale + (to.scale - from.scale) * t;
        const trail = ctx.createLinearGradient(tx, ty, hx, hy);
        trail.addColorStop(0, lime(0));
        trail.addColorStop(1, lime(0.25 + depth * 0.5));
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.1 + depth * 1.1;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        const size = (10 + depth * 12) * scale;
        ctx.globalAlpha = 0.35 + depth * 0.55;
        ctx.drawImage(glow, hx - size / 2, hy - size / 2, size, size);
        ctx.globalAlpha = 1;
      }
      ctx.globalCompositeOperation = 'source-over';

      // neurons, batched by depth
      const dots = Array.from({ length: BUCKETS }, () => []);
      for (const n of nodes) dots[Math.min(BUCKETS - 1, Math.floor(n.depth * BUCKETS))].push(n);
      dots.forEach((bucket, b) => {
        if (!bucket.length) return;
        const depth = (b + 0.5) / BUCKETS;
        ctx.fillStyle = lime(0.16 + depth * depth * 0.6);
        ctx.beginPath();
        for (const n of bucket) {
          const r = n.size * n.scale * (0.7 + depth * 0.5);
          ctx.moveTo(n.px + r, n.py);
          ctx.arc(n.px, n.py, r, 0, Math.PI * 2);
        }
        ctx.fill();
      });

      // neurons that just fired light up
      ctx.globalCompositeOperation = 'lighter';
      for (const n of nodes) {
        if (n.glow < 0.04) continue;
        const size = (14 + n.glow * 26) * n.scale * (0.6 + n.depth * 0.6);
        ctx.globalAlpha = n.glow * (0.4 + n.depth * 0.6);
        ctx.drawImage(glow, n.px - size / 2, n.py - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const loop = (now) => {
      const dt = Math.min(50, now - last);
      last = now;
      step(now, dt);
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (!w || !h || (w === width && h === height)) return;
      // phones resize the viewport as the address bar slides; only re-wire on a real change
      const rewire = w !== width || Math.abs(h - height) > 160;
      width = w;
      height = h;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (rewire) {
        network = buildNetwork(w, h);
        signals = [];
      }
      project();
      draw(performance.now());
    });
    resize.observe(canvas);

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer = { x: e.clientX, y: e.clientY, at: performance.now(), moved: true };
    };
    const onPointerLeave = () => {
      pointer = null;
    };

    if (!still) {
      last = performance.now();
      frame = requestAnimationFrame(loop); // the browser pauses this in background tabs
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="neural-field pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full"
    />
  );
}
