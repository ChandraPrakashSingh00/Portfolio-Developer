import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiAward, FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi';
import SectionIndex from '../components/SectionIndex';
import { Button, Container, PageHeading, SectionHeading, usePageTitle } from '../components/ui';
import { certificateCategories, certificates, projects } from '../data/portfolio';

/*
 * Certificate images live in src/assets/certificates/ (full size, for the viewer) and
 * src/assets/certificates/thumbs/ (for the cards); a certificate's `image` names the file in both.
 */
const fullImages = import.meta.glob('../assets/certificates/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  import: 'default',
});
const thumbImages = import.meta.glob('../assets/certificates/thumbs/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  import: 'default',
});
const fullSrc = (cert) => fullImages[`../assets/certificates/${cert.image}`];
const thumbSrc = (cert) => thumbImages[`../assets/certificates/thumbs/${cert.image}`] ?? fullSrc(cert);

// Each group in category order, with its featured certificate (if any) first.
const groups = certificateCategories
  .map((category) => ({
    ...category,
    id: `certificates-${category.key}`,
    items: certificates
      .filter((cert) => cert.category === category.key)
      .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))),
  }))
  .filter((group) => group.items.length > 0);

// The viewer steps through certificates in the order they appear on the page.
const ordered = groups.flatMap((group) => group.items);

const metaLine = (cert) => [cert.issuer, cert.date].filter(Boolean).join(', ');

function Thumb({ cert, className = '', width = 760, height = 532 }) {
  const src = thumbSrc(cert);
  if (!src) {
    return (
      <div className={`grid place-items-center bg-paper-dark text-[28px] text-muted ${className}`}>
        <FiAward aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt=""
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={`block w-full object-cover ${className}`}
    />
  );
}

function ZoomHint({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute grid h-11 w-11 place-items-center rounded-full bg-neon text-[16px] text-night opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${className}`}
    >
      <FiMaximize2 />
    </span>
  );
}

/** The featured certificate: the letter beside its story. */
function LeadCertificate({ cert, onOpen }) {
  const project = projects.find((p) => p.slug === cert.project);

  return (
    <article className="grid gap-8 neon-card p-5 sm:p-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 lg:gap-14 lg:p-10">
      <button
        type="button"
        onClick={onOpen}
        tabIndex={-1}
        aria-hidden="true"
        data-cursor="Open"
        className="group relative block w-full cursor-pointer self-start overflow-hidden rounded-2xl"
      >
        <Thumb cert={cert} width={560} height={790} className="aspect-5/6 object-top" />
        <ZoomHint className="right-4 bottom-4" />
      </button>

      <div className="flex flex-col">
        <p className="text-[16px] text-accent">{metaLine(cert)}</p>
        <h3 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.9rem)] leading-[1.04] font-bold tracking-[-0.03em]">
          {cert.title}
        </h3>
        <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-ink-soft">{cert.description}</p>

        {cert.quote && (
          <blockquote className="mt-6 max-w-[48ch] text-[clamp(1.1rem,1.7vw,1.3rem)] leading-normal font-medium">
            “{cert.quote}”
          </blockquote>
        )}

        {cert.facts?.length > 0 && (
          <dl className="mt-7 grid gap-x-8 border-t border-rule sm:grid-cols-2">
            {cert.facts.map(({ label, value }) => (
              <div key={label} className="border-b border-rule py-3.5">
                <dt className="text-[14px] text-muted">{label}</dt>
                <dd className="mt-0.5 text-[16px] leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-8 flex flex-wrap gap-3 md:mt-auto md:pt-8">
          <Button type="button" onClick={onOpen}>
            View certificate
            <FiMaximize2 aria-hidden="true" />
          </Button>
          {project && (
            <Button to={`/products/${project.slug}`} variant="outline">
              See the {project.title} product
              <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

/** A certificate card; the title button is stretched over the whole card, so any of it opens the viewer. */
function CertificateCard({ cert, onOpen }) {
  return (
    <article data-cursor="Open" className="group relative flex h-full flex-col overflow-hidden neon-card transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-lift has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-4 has-[button:focus-visible]:outline-accent">
      <div className="relative overflow-hidden border-b border-rule">
        <Thumb
          cert={cert}
          className="aspect-10/7 transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <ZoomHint className="right-4 bottom-4" />
      </div>

      <div className="p-5 sm:p-6">
        {cert.result && (
          <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-neon px-3 py-1 text-[14px] font-semibold text-night">
            <FiAward aria-hidden="true" /> {cert.result}
          </p>
        )}
        <h3 className="font-display text-[1.3rem] leading-tight font-bold tracking-[-0.02em]">
          <button
            type="button"
            onClick={onOpen}
            className="cursor-pointer text-left transition-colors after:absolute after:inset-0 group-hover:text-accent focus-visible:outline-none"
          >
            {cert.title}
            <span className="sr-only"> — view certificate</span>
          </button>
        </h3>
        <p className="mt-1.5 text-[15px] leading-snug text-muted">{metaLine(cert)}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{cert.description}</p>
      </div>
    </article>
  );
}

function CertificateGroup({ group, index, onOpen }) {
  const first = index === 0;
  const cards = group.items.filter((cert) => !cert.featured);
  const open = (cert) => () => onOpen(ordered.indexOf(cert));

  return (
    <section
      id={group.id}
      tabIndex={-1}
      aria-labelledby={`${group.id}-title`}
      className={`${first ? 'reveal mt-12 md:mt-16' : 'reveal-scroll mt-16 md:mt-24'} scroll-mt-24 focus:outline-none`}
      style={first ? { '--d': 3 } : undefined}
    >
      <SectionHeading id={`${group.id}-title`}>{group.title}</SectionHeading>

      <div className="mt-7 space-y-5 md:mt-9 lg:space-y-6">
        {group.items
          .filter((cert) => cert.featured)
          .map((cert) => (
            <LeadCertificate key={cert.title} cert={cert} onOpen={open(cert)} />
          ))}
        {/* two cards share the row in halves, three or more in thirds */}
        <ul className={`grid gap-5 md:grid-cols-2 lg:gap-6 ${cards.length > 2 ? 'lg:grid-cols-3' : ''}`}>
          {cards.map((cert) => (
            <li key={cert.title}>
              <CertificateCard cert={cert} onOpen={open(cert)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Full-screen viewer built on <dialog>: Esc closes, the arrow keys step through, focus stays inside. */
function Viewer({ index, onChange, onClose }) {
  const dialogRef = useRef(null);
  const open = index !== null;
  const cert = open ? ordered[index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // freeze the page behind the viewer, keeping its width steady when the scrollbar goes
  useEffect(() => {
    if (!open) return undefined;
    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, [open]);

  const step = (delta) => onChange((index + delta + ordered.length) % ordered.length);
  const close = () => dialogRef.current?.close();
  const closeOnBackdrop = (e) => {
    if (e.target === e.currentTarget) close();
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const control =
    'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-black/60 text-[20px] text-white transition-colors hover:border-neon hover:bg-black/70 hover:text-neon focus-visible:outline-white';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={onKeyDown}
      aria-labelledby="viewer-title"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-[#080808]/92 backdrop:backdrop-blur-sm"
    >
      {cert && (
        <div className="flex h-full flex-col" onClick={closeOnBackdrop}>
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6" onClick={closeOnBackdrop}>
            <p className="text-[15px] text-white/70 tabular-nums">
              {index + 1} / {ordered.length}
            </p>
            <button type="button" onClick={close} aria-label="Close" className={control}>
              <FiX aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20"
            onClick={closeOnBackdrop}
          >
            <img
              key={cert.image}
              src={fullSrc(cert)}
              alt={`${cert.title} certificate from ${cert.issuer}`}
              className="max-h-full max-w-full animate-[rise_0.35s_ease-out] object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] motion-reduce:animate-none"
            />
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous certificate"
              className={`${control} absolute top-1/2 left-2 -translate-y-1/2 md:left-5`}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next certificate"
              className={`${control} absolute top-1/2 right-2 -translate-y-1/2 md:right-5`}
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>

          <div className="px-4 pt-4 pb-5 text-center md:px-6 md:pb-6" onClick={closeOnBackdrop}>
            <h2 id="viewer-title" className="font-display text-[1.35rem] leading-tight font-bold tracking-[-0.02em] md:text-[1.6rem]">
              {cert.title}
            </h2>
            <p className="mt-1 text-[15px] text-white/70">{metaLine(cert)}</p>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Certificates() {
  usePageTitle(
    'Certificates',
    'Certificates of Chandra Prakash Singh — a letter of appreciation from IIT Roorkee, hackathons including CodeArambh-25 and Technohack 2.0, and courses in MERN stack, web development and SQL.',
  );
  const [viewing, setViewing] = useState(null);

  return (
    <Container>
      <section className="pt-10 pb-12 md:pt-16">
        <PageHeading className="reveal">Certificates &amp; Recognition</PageHeading>
        <p className="reveal mt-6 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft" style={{ '--d': 1 }}>
          Recognition, hackathons and courses from along the way. Open any certificate to see it in full.
        </p>

        <SectionIndex
          navLabel="Certificate groups"
          items={groups.map((group) => ({ id: group.id, title: group.title, count: group.items.length }))}
          className="reveal mt-8"
          style={{ '--d': 2 }}
        />

        {groups.map((group, i) => (
          <CertificateGroup key={group.key} group={group} index={i} onOpen={setViewing} />
        ))}
      </section>

      <Viewer index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
    </Container>
  );
}
