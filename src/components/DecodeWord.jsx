import { useEffect, useLayoutEffect, useRef } from 'react';

const GLYPHS = '/\\<>_-=+*#01';
const HOLD_MS = 2800;

/**
 * Cycles through `words`, each new one "decoding" out of scrambled glyphs letter by letter.
 * The box is sized to the longest word, so the line never reflows. Screen readers only ever
 * get the first word; with reduced motion the first word just stays.
 */
export default function DecodeWord({ words, className = '' }) {
  const textRef = useRef(null);

  // the visible text is written here rather than rendered, since the animation rewrites it
  useLayoutEffect(() => {
    textRef.current.textContent = words[0];
  }, [words]);

  useEffect(() => {
    const el = textRef.current;
    if (words.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    let timer = 0;
    let index = 0;

    const render = (pieces) => {
      el.replaceChildren(
        ...pieces.map(({ char, glyph }) => {
          if (!glyph) return document.createTextNode(char);
          const span = document.createElement('span');
          span.className = 'decode-glyph';
          span.textContent = char;
          return span;
        }),
      );
    };

    const decode = (from, to) => {
      const length = Math.max(from.length, to.length);
      // each letter scrambles for a moment, then settles; left to right with a little jitter
      const letters = Array.from({ length }, (_, i) => {
        const settle = 160 + (i / length) * 560 + Math.random() * 180;
        return { from: from[i] ?? '', to: to[i] ?? '', scramble: settle - 320, settle };
      });
      const start = performance.now();
      const tick = (now) => {
        const t = now - start;
        let settled = 0;
        render(
          letters.map((letter) => {
            if (t >= letter.settle) {
              settled += 1;
              return { char: letter.to };
            }
            if (t >= letter.scramble && letter.to !== ' ') {
              return { char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], glyph: true };
            }
            return { char: letter.from };
          }),
        );
        if (settled < length) frame = requestAnimationFrame(tick);
        else timer = setTimeout(next, HOLD_MS);
      };
      frame = requestAnimationFrame(tick);
    };

    function next() {
      const from = words[index];
      index = (index + 1) % words.length;
      decode(from, words[index]);
    }

    timer = setTimeout(next, HOLD_MS + 900);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      el.textContent = words[0];
    };
  }, [words]);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className={`relative inline-grid align-top ${className}`}>
        {words.map((word) => (
          <span key={word} className="invisible col-start-1 row-start-1">
            {word}
          </span>
        ))}
        <span ref={textRef} className="absolute inset-0 whitespace-nowrap" />
      </span>
    </>
  );
}
