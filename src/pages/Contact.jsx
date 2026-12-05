import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowRight, FiArrowUpRight, FiCheck, FiCopy, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import {
  Container,
  HandNote,
  PageHeading,
  SectionLabel,
  SocialIcons,
  externalProps,
  usePageTitle,
} from '../components/ui';
import { experience, profile, socials } from '../data/portfolio';

// Optional Formspree endpoint (set VITE_FORM_ENDPOINT in .env). Without it the
// form falls back to opening the visitor's email app with the message filled in.
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim();

// wa.me needs the number as digits only (country code included, no "+" or spaces)
const whatsappUrl = `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`;
// lets a long address wrap after the @ instead of mid-word
const [emailUser, emailDomain] = profile.email.split('@');
const emailWithBreak = (
  <>
    {emailUser}@<wbr />
    {emailDomain}
  </>
);
const telUrl = `tel:${profile.phone.replace(/\s/g, '')}`;
const isFreelancing = experience.some((job) => job.current && job.type === 'Freelance');

const topics = ['Website', 'Web app', 'E-commerce', 'Freelance work', 'Job opportunity', 'Just saying hi'];

const emptyForm = { name: '', email: '', message: '', topic: '' };

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!email.trim()) errors.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (!message.trim()) errors.message = 'Please write a short message.';
  else if (message.trim().length < 10) errors.message = 'Please add a little more detail (at least 10 characters).';
  return errors;
}

const statusMessages = {
  sent: 'Thank you! Your message has been sent. I will get back to you soon.',
  mailto: 'Your email app should open with the message ready to send. If it doesn’t, copy my address and paste your message into any email.',
  error: `Sorry, something went wrong. Please try again or email me at ${profile.email}.`,
};

/** Copies the email address; falls back to a prompt where the clipboard API is blocked. */
function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy my email address:', profile.email);
    }
  };
  return [copied, copy];
}

/** Current time in Greater Noida (IST), refreshed every 30 seconds. */
function LocalTime() {
  const format = () =>
    new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true })
      .format(new Date())
      .toUpperCase();
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);
  return <time className="font-semibold text-ink tabular-nums">{time}</time>;
}

function Field({ id, label, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink">
        {label}{' '}
        <span aria-hidden="true" className="text-accent">
          *
        </span>
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[12px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'w-full border bg-paper px-3.5 py-3 text-[15px] text-ink placeholder:text-muted/80 transition-[color,background-color,border-color,box-shadow] focus:border-accent focus:bg-paper-light focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-neon)_18%,transparent)] focus:outline-none disabled:opacity-60';

function DirectLine({ icon: Icon, label, value, href, action, children }) {
  return (
    <li className="group flex items-center gap-4 border-b border-rule py-4 last:border-b-0">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-rule bg-paper text-[16px] text-accent transition group-hover:border-neon group-hover:bg-neon group-hover:text-night group-hover:shadow-neon">
        <Icon aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
        {href ? (
          <a
            href={href}
            className="mt-0.5 block wrap-break-word text-[14px] text-ink sm:text-[15px] transition-colors hover:text-accent"
            {...externalProps(href)}
          >
            {value}
          </a>
        ) : (
          <p className="mt-0.5 text-[15px] text-ink">{value}</p>
        )}
      </div>
      {children}
      {action && href && (
        <a
          href={href}
          aria-label={`${action}: ${value}`}
          className="hidden shrink-0 items-center gap-1 text-[12px] font-semibold text-ink-soft transition-colors hover:text-accent sm:inline-flex"
          {...externalProps(href)}
        >
          {action} <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export default function Contact() {
  usePageTitle(
    'Contact',
    'Get in touch with Chandra Prakash Singh for freelance projects, collaborations or opportunities. Email, phone and WhatsApp details.',
  );
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error
  const [honeypot, setHoneypot] = useState('');
  const [copied, copyEmail] = useCopyEmail();

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((errs) => ({ ...errs, [name]: undefined }));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    // Bots fill the hidden field; pretend success and drop the message.
    if (honeypot) {
      setStatus('sent');
      setForm(emptyForm);
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      topic: form.topic,
      message: form.message.trim(),
    };
    const subject = `${payload.topic ? `[${payload.topic}] ` : ''}Portfolio enquiry from ${payload.name}`;

    if (!FORM_ENDPOINT) {
      const body = `${payload.message}\n\n— ${payload.name} (${payload.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      // keep what they typed: if no mail app is set up, nothing opens and the message must not vanish
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, _subject: subject, _replyto: payload.email }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus('sent');
      setForm(emptyForm);
    } catch {
      setStatus('error');
    }
  };

  const sending = status === 'sending';

  const fieldProps = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: update,
    disabled: sending,
    'aria-required': true,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: `${inputClass} ${errors[name] ? 'border-danger' : 'border-rule'}`,
  });

  return (
    <Container>
      <section className="py-10 md:py-14">
        {/* header */}
        <div className="flex items-end justify-between gap-8">
          <div className="max-w-2xl">
            <SectionLabel className="reveal">Get in Touch</SectionLabel>
            <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
              Let&apos;s Work Together
            </PageHeading>
            <p className="reveal mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink-soft" style={{ '--d': 2 }}>
              Have a project in mind, an opportunity to share or just want to say hello? Write to me below or reach me
              directly. I&apos;d love to hear from you.
            </p>
          </div>

          <HandNote className="reveal mr-6 -mb-6 hidden shrink-0 -rotate-6 text-[28px] lg:block" style={{ '--d': 2 }}>
            <span className="block">Let&apos;s build</span>
            <span className="block pl-6">something great</span>
            <svg viewBox="0 0 90 60" className="mt-1 ml-4 w-16 -scale-x-100" fill="none" aria-hidden="true">
              <path d="M6 6 C 10 40, 40 55, 80 38" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M70 31 L81 38 L69 44" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </HandNote>
        </div>

        {/* status strip */}
        <div
          className="reveal mt-10 grid grid-cols-1 gap-y-3 border-y-[3px] border-double border-ink/85 py-4 text-[13.5px] text-ink-soft sm:grid-cols-2 lg:grid-cols-3"
          style={{ '--d': 3 }}
        >
          {isFreelancing && (
            <p className="flex items-center gap-2.5">
              <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/60 motion-reduce:animate-none" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <span>
                <strong className="font-semibold text-ink">Available</strong> for freelance projects
              </span>
            </p>
          )}
          <p className="flex items-center gap-2.5 lg:justify-center">
            <FiMapPin aria-hidden="true" className="shrink-0 text-accent" />
            <span>
              Greater Noida · <LocalTime /> IST
            </span>
          </p>
          <a
            href={whatsappUrl}
            className="group flex items-center gap-2.5 transition-colors hover:text-accent lg:justify-end"
            {...externalProps(whatsappUrl)}
          >
            <FaWhatsapp aria-hidden="true" className="shrink-0 text-[15px] text-accent" />
            <span>
              Prefer chat? <strong className="font-semibold text-ink group-hover:text-accent">Message on WhatsApp</strong>
            </span>
            <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          {/* letter */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="reveal relative border border-ink/80 bg-paper-light shadow-[10px_10px_0_0_color-mix(in_oklab,var(--color-neon)_20%,transparent)]"
            style={{ '--d': 4 }}
            aria-labelledby="write-to-me"
            aria-busy={sending}
          >
            <div className="flex items-center justify-between gap-4 border-b border-ink/80 px-6 py-3 md:px-8">
              <h2 id="write-to-me" className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink">
                Write to me
              </h2>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                <span className="text-accent">*</span> Required
              </span>
            </div>

            {/* flex gap (not space-y) so the hidden status line adds no trailing space */}
            <div className="flex flex-col gap-6 p-6 md:p-8">
              <fieldset>
                <legend className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink">
                  What&apos;s it about? <span className="font-semibold normal-case tracking-normal text-muted">(optional)</span>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <label
                      key={topic}
                      className="cursor-pointer border border-rule bg-paper px-3.5 py-2 text-[13px] text-ink-soft transition-colors select-none hover:border-ink hover:text-ink has-checked:border-neon has-checked:bg-neon has-checked:text-night has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                    >
                      <input
                        type="radio"
                        name="topic"
                        value={topic}
                        checked={form.topic === topic}
                        onChange={update}
                        disabled={sending}
                        className="sr-only"
                      />
                      {topic}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="name" label="Your name" error={errors.name}>
                  <input type="text" autoComplete="name" placeholder="Jane Doe" maxLength={80} {...fieldProps('name')} />
                </Field>
                <Field id="email" label="Your email" error={errors.email}>
                  <input
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="jane@company.com"
                    maxLength={120}
                    {...fieldProps('email')}
                  />
                </Field>
              </div>

              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  rows={6}
                  placeholder="Tell me about your project, timeline or idea…"
                  maxLength={2000}
                  {...fieldProps('message')}
                />
              </Field>

              {/* spam trap: invisible to people, irresistible to bots */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12.5px] text-muted">
                  {FORM_ENDPOINT ? 'Your message comes straight to my inbox.' : 'Sending opens your email app with the message ready.'}
                </p>
                <button
                  type="submit"
                  disabled={sending}
                  className="group inline-flex shrink-0 items-center justify-center gap-2.5 bg-neon px-6 py-3 text-[13px] font-semibold tracking-wide text-night transition-[background-color,box-shadow] hover:bg-neon-soft hover:shadow-neon disabled:cursor-wait disabled:opacity-75"
                >
                  {sending ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-night/40 border-t-night"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>

              <div
                role="status"
                aria-live="polite"
                className={`${statusMessages[status] ? '' : 'sr-only'} ${
                  status === 'error' ? 'border-danger text-danger' : 'border-rule text-ink-soft'
                } border-l-2 bg-paper py-3 pr-3 pl-4 text-[13.5px]`}
              >
                {statusMessages[status] ?? ''}
                {(status === 'mailto' || status === 'error') && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mt-2 flex items-center gap-1.5 font-semibold text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {copied ? 'Copied!' : `Copy ${profile.email}`}
                  </button>
                )}
              </div>
            </div>
          </form>

          {/* direct lines */}
          <aside className="reveal" style={{ '--d': 5 }} aria-labelledby="direct-lines">
            <h2
              id="direct-lines"
              className="border-b border-ink/80 pb-3 text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink"
            >
              Direct lines
            </h2>
            <ul>
              <DirectLine icon={FiMail} label="Email" value={emailWithBreak} href={`mailto:${profile.email}`}>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  title={copied ? 'Copied!' : 'Copy'}
                  className="grid h-9 w-9 shrink-0 place-items-center border border-rule text-[14px] text-ink transition-colors hover:border-ink hover:text-accent"
                >
                  {copied ? <FiCheck aria-hidden="true" className="text-accent" /> : <FiCopy aria-hidden="true" />}
                </button>
              </DirectLine>
              <DirectLine icon={FiPhone} label="Phone" value={profile.phone} href={telUrl} action="Call" />
              <DirectLine icon={FaWhatsapp} label="WhatsApp" value={profile.whatsapp} href={whatsappUrl} action="Chat" />
              <DirectLine icon={FiMapPin} label="Based in" value={profile.locationFull}>
                <span className="shrink-0 text-[12px] text-muted">IST · UTC+5:30</span>
              </DirectLine>
            </ul>

            <div className="mt-8">
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-muted">Find me online</h3>
              <SocialIcons items={socials} boxed className="mt-3 gap-2.5 text-[16px]" />
            </div>

            <figure className="mt-8 border-t border-rule pt-6">
              <span aria-hidden="true" className="block font-display text-5xl leading-[0.4] text-accent">
                “
              </span>
              <blockquote className="mt-2 pl-5 font-serif text-[1.1rem] font-normal italic leading-snug text-ink">
                Good software starts with a good conversation.
              </blockquote>
            </figure>
          </aside>
        </div>
      </section>
    </Container>
  );
}
