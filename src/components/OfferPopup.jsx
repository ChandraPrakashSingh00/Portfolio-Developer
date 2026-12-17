import { useEffect, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowRight, FiCheck, FiGift, FiX } from 'react-icons/fi';
import { Button } from './ui';
import { offer, profile } from '../data/portfolio';

// how long after the page shows (or after the intro curtain lifts) the offer opens
const OPEN_DELAY_MS = 1500;
const AFTER_INTRO_MS = 1700;
const CLOSE_MS = 260;

const endsAtTime = offer.endsAt ? new Date(offer.endsAt).getTime() : NaN;
const hasDeadline = Number.isFinite(endsAtTime);
const isRunning = () => offer.active && (!hasDeadline || endsAtTime > Date.now());

const claimUrl = `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(offer.whatsappText)}`;

/** Days / hours / minutes / seconds left until `endsAt`, ticking every second. */
function Countdown({ onEnd }) {
  const [left, setLeft] = useState(() => endsAtTime - Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      const ms = endsAtTime - Date.now();
      setLeft(ms);
      if (ms <= 0) onEnd();
    }, 1000);
    return () => clearInterval(id);
  }, [onEnd]);

  const s = Math.max(0, Math.floor(left / 1000));
  const units = [
    ['Days', Math.floor(s / 86400)],
    ['Hrs', Math.floor(s / 3600) % 24],
    ['Min', Math.floor(s / 60) % 60],
    ['Sec', s % 60],
  ];

  return (
    <div className="mt-6">
      <p className="text-[12px] font-semibold tracking-[0.2em] text-muted uppercase">Ends in</p>
      <dl className="mt-2 grid grid-cols-4 gap-2">
        {units.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-rule bg-night/60 px-2 py-2.5 text-center">
            <dd className="text-2xl font-bold text-ink tabular-nums">{String(value).padStart(2, '0')}</dd>
            <dt className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">{label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** A slowly turning "OFFER • AVAILABLE • NOW" stamp; decoration only. */
function Seal() {
  return (
    <div
      aria-hidden="true"
      className="offer-seal-wrap pointer-events-none absolute -right-3 -bottom-7 grid size-28 place-items-center sm:-right-9 sm:-bottom-9 sm:size-32"
    >
      <svg viewBox="0 0 120 120" className="offer-seal absolute inset-0 size-full">
        <circle cx="60" cy="60" r="58" className="fill-neon" />
        <path id="offer-seal-path" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" fill="none" />
        <text className="fill-night text-[11.5px] font-bold tracking-[0.16em] uppercase">
          <textPath href="#offer-seal-path" textLength="266" lengthAdjust="spacing">
            Offer • Available • Now •
          </textPath>
        </text>
      </svg>
      <span className="relative grid size-11 place-items-center rounded-full bg-night text-neon">
        <FiGift className="size-5" />
      </span>
    </div>
  );
}

/**
 * The "Offer available now" pop-up (text in `offer`, src/data/portfolio.js). It opens a moment
 * after the site loads, after the intro if that is playing, so on every load or reload but not
 * when moving between pages. Once closed, an "Offer" button at the bottom left brings it back.
 * It is a modal <dialog>: focus stays inside, Esc or a click outside closes it.
 */
export default function OfferPopup() {
  const dialogRef = useRef(null);
  const [running, setRunning] = useState(isRunning);
  const [closing, setClosing] = useState(false);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(false);

  const show = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setClosing(false);
    dialog.showModal();
    setOpen(true);
    setSeen(true);
  };

  const close = (animate = true) => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || still) {
      dialog.close();
      return;
    }
    setClosing(true);
    setTimeout(() => dialog.close(), CLOSE_MS);
  };

  // open it once per page load, after the intro curtain (index.html's `is-loading`) has gone
  useEffect(() => {
    if (!running) return undefined;
    const root = document.documentElement;
    let timer = 0;
    let watcher = null;

    if (root.classList.contains('is-loading')) {
      watcher = new MutationObserver(() => {
        if (root.classList.contains('is-loading')) return;
        watcher.disconnect();
        timer = setTimeout(show, AFTER_INTRO_MS);
      });
      watcher.observe(root, { attributes: true, attributeFilter: ['class'] });
    } else {
      timer = setTimeout(show, OPEN_DELAY_MS);
    }
    return () => {
      watcher?.disconnect();
      clearTimeout(timer);
    };
    // once per page load: Layout (and so this) stays mounted while moving between pages
  }, []);

  // `close` fires for Esc, the buttons and closing by any other route
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const onClose = () => {
      setOpen(false);
      setClosing(false);
    };
    // Esc: play the closing animation instead of vanishing at once
    const onCancel = (e) => {
      e.preventDefault();
      close();
    };
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('cancel', onCancel);
    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('cancel', onCancel);
    };
  }, []);

  const endOffer = () => {
    close(false);
    setRunning(false);
  };

  if (!running) return null;

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-labelledby="offer-title"
        aria-describedby="offer-text"
        className={`offer-dialog ${closing ? 'is-closing' : ''}`}
        // a click on the backdrop lands on the <dialog> itself
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="neon-card relative overflow-visible p-6 pb-8 shadow-[0_0_80px_-20px_var(--color-neon)] sm:p-9 sm:pb-10">
          {/* slashes leaning in from the top right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] mask-[linear-gradient(to_bottom,#000,transparent_70%)]"
          >
            <span className="absolute -top-6 right-24 h-48 w-6 -skew-x-12 bg-neon/10" />
            <span className="absolute -top-6 right-8 h-48 w-12 -skew-x-12 bg-neon/14" />
          </div>

          <button
            type="button"
            onClick={() => close()}
            aria-label="Close offer"
            className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-rule text-ink-soft transition-colors hover:border-accent hover:text-accent"
          >
            <FiX className="size-5" />
          </button>

          <p className="relative inline-flex items-center gap-2.5 rounded-full border border-line bg-neon/10 py-1.5 pr-4 pl-3 text-[12px] font-semibold tracking-[0.18em] text-accent uppercase">
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-neon opacity-70 motion-reduce:hidden" />
              <span className="relative size-2.5 rounded-full bg-neon" />
            </span>
            {offer.badge}
          </p>

          <h2
            id="offer-title"
            className="relative mt-5 pr-6 text-[clamp(2rem,7vw,2.9rem)] leading-[1.02] font-bold tracking-tight [font-stretch:116%]"
          >
            {offer.title} <span className="text-accent">{offer.highlight}</span>
          </h2>

          <p id="offer-text" className="relative mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-soft sm:text-base">
            {offer.text}
          </p>

          {offer.points.length > 0 && (
            <ul className="relative mt-5 grid gap-2.5">
              {offer.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-neon text-night">
                    <FiCheck className="size-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}

          {hasDeadline && <Countdown onEnd={endOffer} />}

          <div className="relative mt-7 flex flex-wrap gap-3">
            <Button href={claimUrl} onClick={() => close(false)}>
              <FaWhatsapp className="size-5" />
              Claim on WhatsApp
            </Button>
            <Button to="/services" variant="outline" onClick={() => close(false)}>
              See services
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {offer.note && <p className="relative mt-5 pr-24 text-[13px] text-muted sm:pr-20">{offer.note}</p>}

          <Seal />
        </div>
      </dialog>

      {/* brings the offer back once it has been closed */}
      {seen && !open && (
        <button
          type="button"
          onClick={show}
          className="offer-pill fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full bg-neon py-2.5 pr-5 pl-3.5 text-[14px] font-semibold text-night shadow-[0_10px_40px_-10px_var(--color-neon)] transition-transform hover:-translate-y-0.5"
          data-magnetic
        >
          <span className="relative flex size-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-night opacity-50 motion-reduce:hidden" />
            <span className="relative size-2.5 rounded-full bg-night" />
          </span>
          <FiGift className="size-4" />
          Offer
          <span className="sr-only">: {offer.badge}</span>
        </button>
      )}
    </>
  );
}
