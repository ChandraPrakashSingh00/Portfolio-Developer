import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiAward, FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi';
import SectionIndex from '../components/SectionIndex';
import { Button, Container, PageHeading, SectionLabel, usePageTitle } from '../components/ui';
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

const countLabel = (count) => `${count} ${count === 1 ? 'certificate' : 'certificates'}`;
const metaLine = (cert) => [cert.issuer, cert.date].filter(Boolean).join(' · ');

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
      className={`absolute grid h-9 w-9 place-items-center bg-neon text-[15px] text-night opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${className}`}
    >
      <FiMaximize2 />
    </span>
  );
}

/** The featured certificate, laid out like the lead story on a front page. */
function LeadCertificate({ cert, onOpen }) {
  const project = projects.find((p) => p.slug === cert.project);

  return (
    <article className="flex h-full flex-col border border-ink bg-paper-light">
      <div className="flex items-center justify-between gap-4 border-b border-ink px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] md:px-7">
        <span className="flex items-center gap-2 text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Lead story
        </span>
        {cert.date && <span className="text-muted">{cert.date}</span>}
      </div>

      <div className="grid flex-1 gap-8 p-5 sm:grid-cols-[minmax(0,230px)_1fr] md:p-7 lg:grid-cols-[minmax(0,250px)_1fr] lg:gap-9">
        {/* offset accent block behind the framed letter, like the About portrait */}
        <button
          type="button"
          onClick={onOpen}
          tabIndex={-1}
          aria-hidden="true"
          className="group relative block w-full max-w-60 self-start pr-3 pb-3 sm:max-w-none"
        >
          <span className="absolute top-3 right-0 bottom-0 left-3 bg-neon shadow-[0_0_36px_-10px_var(--color-neon)]" />
          <span className="relative block border border-ink/80 bg-paper p-1.5">
            <Thumb cert={cert} width={560} height={790} className="aspect-5/7 object-top" />
          </span>
          <ZoomHint className="right-6 bottom-6" />
        </button>

        <div className="flex flex-col">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">{cert.issuer}</p>
          <h3 className="mt-2 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.05] text-ink">{cert.title}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{cert.description}</p>

          {cert.quote && (
            <blockquote className="mt-5 border-l-2 border-accent pl-4 font-serif text-[1.05rem] italic leading-snug text-ink">
              “{cert.quote}”
            </blockquote>
          )}

          {cert.facts?.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 border-t border-rule">
              {cert.facts.map(({ label, value }) => (
                <div key={label} className="border-b border-rule py-3 pr-3 even:border-l even:pl-4">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{label}</dt>
                  <dd className="mt-1 text-[14px] leading-snug text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-7 flex flex-wrap gap-3 lg:mt-auto lg:pt-7">
            <Button type="button" onClick={onOpen}>
              View certificate
              <FiMaximize2 aria-hidden="true" />
            </Button>
            {project && (
              <Button to={`/projects/${project.slug}`} variant="outline">
                See the {project.title} project
                <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** A certificate card; the title button is stretched over the whole card, so any of it opens the viewer. */
function CertificateCard({ cert, onOpen }) {
  return (
    <article className="group relative flex flex-col outline-offset-4 outline-accent has-[button:focus-visible]:outline-2">
      <div className="relative border border-rule bg-paper-light p-2 transition duration-300 group-hover:border-accent/50 group-hover:shadow-lift">
        <div className="overflow-hidden">
          <Thumb
            cert={cert}
            className="aspect-10/7 transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        {cert.result && (
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-neon px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-night">
            <FiAward aria-hidden="true" /> {cert.result}
          </span>
        )}
        <ZoomHint className="right-4 bottom-4" />
      </div>

      <h3 className="mt-4 font-display text-[1.45rem] leading-tight text-ink">
        <button
          type="button"
          onClick={onOpen}
          className="text-left transition-colors after:absolute after:inset-0 group-hover:text-accent focus-visible:outline-none"
        >
          {cert.title}
          <span className="sr-only"> — view certificate</span>
        </button>
      </h3>
      <p className="mt-1 text-[13px] leading-snug text-muted">{metaLine(cert)}</p>
      <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{cert.description}</p>
    </article>
  );
}

function CertificateGroup({ group, index, onOpen }) {
  const first = index === 0;
  return (
    <section
      id={group.id}
      tabIndex={-1}
      aria-labelledby={`${group.id}-title`}
      className={`${first ? 'reveal' : 'reveal-scroll border-t border-rule'} scroll-mt-16 py-10 focus:outline-none md:py-12`}
      style={first ? { '--d': 4 } : undefined}
    >
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="font-display text-[2.75rem] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-accent)] opacity-80"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <h2 id={`${group.id}-title`} className="font-display text-[clamp(1.7rem,2.8vw,2.25rem)] leading-tight text-ink">
          {group.title}
        </h2>
        {/* the index above already lists the counts, so phones skip them here */}
        <span aria-hidden="true" className="hidden h-px flex-1 bg-rule sm:block" />
        <span className="hidden text-[10.5px] font-bold uppercase tracking-[0.18em] whitespace-nowrap text-accent sm:block">
          {countLabel(group.items.length)}
        </span>
      </div>

      <ul className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {group.items.map((cert) => {
          const open = () => onOpen(ordered.indexOf(cert));
          return cert.featured ? (
            <li key={cert.title} className="md:col-span-2 lg:row-span-2">
              <LeadCertificate cert={cert} onOpen={open} />
            </li>
          ) : (
            <li key={cert.title}>
              <CertificateCard cert={cert} onOpen={open} />
            </li>
          );
        })}
      </ul>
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
    'grid h-11 w-11 shrink-0 place-items-center border border-white/25 bg-black/40 text-[20px] text-white transition-colors hover:border-neon hover:bg-black/70 hover:text-neon focus-visible:outline-white';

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
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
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
            <h2 id="viewer-title" className="font-display text-[1.45rem] leading-tight md:text-[1.7rem]">
              {cert.title}
            </h2>
            <p className="mt-1 text-[13px] text-white/70">{metaLine(cert)}</p>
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
      <section className="py-10 md:py-14">
        <SectionLabel className="reveal">Certificates</SectionLabel>
        <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
          Certificates &amp; Recognition
        </PageHeading>
        <p className="reveal mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft" style={{ '--d': 2 }}>
          Recognition, hackathons and courses from along the way. Open any certificate to see it in full.
        </p>

        <SectionIndex
          label="Certificate index"
          navLabel="Certificate groups"
          summary={
            <>
              <strong className="font-semibold text-ink">{countLabel(certificates.length)}</strong> in {groups.length}{' '}
              groups
            </>
          }
          items={groups.map((group) => ({ id: group.id, title: group.title, meta: countLabel(group.items.length) }))}
          className="reveal mt-10"
          style={{ '--d': 3 }}
        />

        {groups.map((group, i) => (
          <CertificateGroup key={group.key} group={group} index={i} onOpen={setViewing} />
        ))}
      </section>

      <Viewer index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
    </Container>
  );
}
