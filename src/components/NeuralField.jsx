import { useEffect, useRef } from 'react';

const LEAN = 0.2126; // tan 12°, the angle of the brand slash
const EDGE_MS = 720; // time a signal takes from one layer to the next
const MAX_SIGNALS = 36;
const REACH = 130; // how close the pointer has to be to set a node off

const neon = (alpha) => `rgb(184 255 0 / ${alpha})`;

/** A feed-forward network filling the canvas: leaning layers, each node wired to the next layer. */
function buildNetwork(width, height) {
  const gap = Math.min(180, Math.max(96, width / 8));
  const layerCount = Math.ceil((width + height * LEAN) / gap) + 1;
  const perLayer = Math.max(4, Math.round(height / 125));

  const layers = Array.from({ length: layerCount }, (_, l) => {
    const count = perLayer + (l % 2);
    return Array.from({ length: count }, (_, i) => {
      const y = ((i + 0.5 + (Math.random() - 0.5) * 0.55) / count) * height;
      return { x: l * gap - y * LEAN, y, glow: 0, firedAt: -Infinity, next: [] };
    });
  });

  layers.forEach((layer, l) => {
    const following = layers[l + 1];
    if (!following) return;
    layer.forEach((node) => {
      const nearest = [...following].sort((a, b) => Math.abs(a.y - node.y) - Math.abs(b.y - node.y));
      node.next = nearest.slice(0, 3);
    });
  });

  return { layers, nodes: layers.flat() };
}

/**
 * The backdrop of every page: a neural network with signals passing through it, layer by layer.
 * Nodes near the pointer fire too. It stays fixed behind the content and starts below the navbar
 * (see .neural-field). Decoration only; with reduced motion it's a still drawing.
 */
export default function NeuralField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let network = { layers: [], nodes: [] };
    let signals = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let nextInput = 0;
    let pointer = null;

    const fire = (node, now) => {
      node.glow = 1;
      node.firedAt = now;
      const count = Math.random() < 0.3 ? 2 : 1;
      const first = Math.floor(Math.random() * node.next.length);
      for (let i = 0; i < count && i < node.next.length && signals.length < MAX_SIGNALS; i += 1) {
        signals.push({ from: node, to: node.next[(first + i) % node.next.length], t: 0 });
      }
    };

    const step = (now, dt) => {
      if (now > nextInput) {
        // new input enters through the first layers
        const layer = network.layers[Math.floor(Math.random() * Math.min(3, network.layers.length))];
        if (layer) fire(layer[Math.floor(Math.random() * layer.length)], now);
        nextInput = now + 380 + Math.random() * 420;
      }

      if (pointer) {
        const box = canvas.getBoundingClientRect();
        const px = pointer.x - box.left;
        const py = pointer.y - box.top;
        pointer = null; // only a moving pointer sets nodes off
        network.nodes.forEach((node) => {
          if (now - node.firedAt > 900 && Math.hypot(node.x - px, node.y - py) < REACH) fire(node, now);
        });
      }

      const arrived = [];
      signals = signals.filter((signal) => {
        signal.t += dt / EDGE_MS;
        if (signal.t < 1) return true;
        arrived.push(signal.to);
        return false;
      });
      arrived.forEach((node) => fire(node, now));
      network.nodes.forEach((node) => {
        node.glow *= Math.exp(-dt / 420);
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';

      ctx.lineWidth = 1;
      ctx.strokeStyle = neon(0.075);
      ctx.beginPath();
      network.nodes.forEach((node) =>
        node.next.forEach((to) => {
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(to.x, to.y);
        }),
      );
      ctx.stroke();

      // a signal is a short bright stretch of its edge
      ctx.lineWidth = 1.75;
      signals.forEach(({ from, to, t }) => {
        const tail = Math.max(0, t - 0.24);
        const x = (p) => from.x + (to.x - from.x) * p;
        const y = (p) => from.y + (to.y - from.y) * p;
        const fade = ctx.createLinearGradient(x(tail), y(tail), x(t), y(t));
        fade.addColorStop(0, neon(0));
        fade.addColorStop(1, neon(0.42));
        ctx.strokeStyle = fade;
        ctx.beginPath();
        ctx.moveTo(x(tail), y(tail));
        ctx.lineTo(x(t), y(t));
        ctx.stroke();
      });

      // nodes are small slashes
      network.nodes.forEach(({ x, y, glow }) => {
        const half = 4 + glow * 3;
        ctx.lineWidth = 2.25 + glow;
        ctx.strokeStyle = neon(0.2 + glow * 0.35);
        ctx.beginPath();
        ctx.moveTo(x + half * LEAN, y - half);
        ctx.lineTo(x - half * LEAN, y + half);
        ctx.stroke();
      });
    };

    const loop = (now) => {
      const dt = Math.min(50, now - last);
      last = now;
      step(now, dt);
      draw();
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (!w || !h || (w === width && h === height)) return;
      width = w;
      height = h;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      network = buildNetwork(w, h);
      signals = [];
      draw();
    });
    resize.observe(canvas);

    const onPointerMove = (e) => {
      if (e.pointerType === 'mouse') pointer = { x: e.clientX, y: e.clientY };
    };
    if (!still) {
      last = performance.now();
      frame = requestAnimationFrame(loop); // the browser pauses this in background tabs
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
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
