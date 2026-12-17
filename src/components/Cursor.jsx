import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], label, select, summary';
const TEXT_FIELD = 'input:not([type="radio"], [type="checkbox"], [type="submit"], [type="button"]), textarea';

/**
 * A lime ring that trails the mouse (the system pointer stays as it is). It swells over links
 * and buttons, shrinks over text fields, and over anything with `data-cursor="View"` it fills
 * lime and shows that word. Buttons marked `data-magnetic` lean toward the pointer.
 * Mouse only; with reduced motion nothing is added.
 */
export default function Cursor() {
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || still) return undefined;

    const ring = ringRef.current;
    const label = labelRef.current;
    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let frame = 0;
    let shown = false;
    let magnet = null;

    const follow = () => {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(follow) : 0;
    };

    const release = () => {
      if (magnet) magnet.style.translate = '';
      magnet = null;
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        ring.setAttribute('data-shown', '');
      }
      if (!frame) frame = requestAnimationFrame(follow);

      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest('[data-cursor]');
      let state = '';
      if (labelled) state = 'label';
      else if (target?.closest(TEXT_FIELD)) state = 'text';
      else if (target?.closest(INTERACTIVE)) state = 'link';
      if (ring.dataset.state !== state) ring.dataset.state = state;
      if (labelled && label.textContent !== labelled.dataset.cursor) label.textContent = labelled.dataset.cursor;
      ring.toggleAttribute('data-on-lime', Boolean(target?.closest('.bg-neon, .service-row')));

      const pull = target?.closest('[data-magnetic]:not(:disabled)');
      if (pull !== magnet) release();
      if (pull) {
        magnet = pull;
        const box = pull.getBoundingClientRect();
        const dx = (x - (box.left + box.width / 2)) * 0.2;
        const dy = (y - (box.top + box.height / 2)) * 0.3;
        pull.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }
    };

    const onLeave = () => {
      shown = false;
      ring.removeAttribute('data-shown');
      release();
    };
    const onDown = () => ring.setAttribute('data-down', '');
    const onUp = () => ring.removeAttribute('data-down');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      release();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ringRef} aria-hidden="true" className="cursor-ring">
      <span ref={labelRef} className="cursor-label" />
    </div>
  );
}
