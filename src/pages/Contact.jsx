import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowRight, FiCheck, FiCopy, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Button, Container, EmailText, PageHeading, SocialIcons, externalProps, usePageTitle } from '../components/ui';
import { experience, profile, socials } from '../data/portfolio';

// Optional Formspree endpoint (set VITE_FORM_ENDPOINT in .env). Without it the
// form falls back to opening the visitor's email app with the message filled in.
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim();

// wa.me needs the number as digits only (country code included, no "+" or spaces)
const whatsappUrl = `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`;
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
      <label htmlFor={id} className="block text-[15px] font-semibold text-ink">
        {label}{' '}
        <span aria-hidden="true" className="text-accent">
          *
        </span>
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[14px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'w-full rounded-xl border bg-paper px-4 py-3 text-[16px] text-ink placeholder:text-muted transition-[color,background-color,border-color,box-shadow] focus:border-accent focus:bg-paper-light focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-neon)_18%,transparent)] focus:outline-none disabled:opacity-60';

function DirectLine({ icon: Icon, label, value, href, children }) {
  return (
    <li className="flex items-center gap-4 border-b border-rule py-4">
      <Icon aria-hidden="true" className="shrink-0 text-[19px] text-accent" />
      <div className="min-w-0 flex-1">
        <p className="text-[14px] text-muted">{label}</p>
        {href ? (
          <a
            href={href}
            className="block wrap-break-word text-[17px] font-medium transition-colors hover:text-accent"
            {...externalProps(href)}
          >
            {value}
          </a>
        ) : (
          <p className="text-[17px] font-medium">{value}</p>
        )}
      </div>
      {children}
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
      <section className="grid gap-12 pt-10 pb-12 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 xl:gap-20">
        {/* introduction and direct lines */}
        <div>
          <PageHeading className="reveal">Let&apos;s Work Together</PageHeading>
          <p className="reveal mt-6 max-w-[50ch] text-[17px] leading-relaxed text-ink-soft" style={{ '--d': 1 }}>
            Have a project in mind, an opportunity to share or just want to say hello? Write to me here or reach me
            directly. I&apos;d love to hear from you.
          </p>

          <div className="reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ '--d': 2 }}>
            <Button href={whatsappUrl}>
              <FaWhatsapp aria-hidden="true" className="text-[18px]" /> Message on WhatsApp
            </Button>
            {isFreelancing && (
              <p className="flex items-center gap-2.5 text-[15px]">
                <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/60 motion-reduce:animate-none" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                Available for freelance projects
              </p>
            )}
          </div>

          <div className="reveal mt-10" style={{ '--d': 3 }}>
            <ul className="border-t border-rule">
              <DirectLine
                icon={FiMail}
                label="Email"
                value={<EmailText address={profile.email} />}
                href={`mailto:${profile.email}`}
              >
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  title={copied ? 'Copied!' : 'Copy'}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-rule text-[16px] transition-colors hover:border-neon hover:text-accent"
                >
                  {copied ? <FiCheck aria-hidden="true" className="text-accent" /> : <FiCopy aria-hidden="true" />}
                </button>
              </DirectLine>
              <DirectLine icon={FiPhone} label="Phone" value={profile.phone} href={telUrl} />
              <DirectLine icon={FiMapPin} label="Based in" value={profile.locationFull}>
                <p className="shrink-0 text-right text-[14px] text-muted">
                  <LocalTime /> IST
                </p>
              </DirectLine>
            </ul>
            <SocialIcons items={socials} className="mt-7" />
          </div>
        </div>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="reveal relative self-start neon-card p-5 sm:p-8 lg:p-10"
          style={{ '--d': 2 }}
          aria-labelledby="write-to-me"
          aria-busy={sending}
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="write-to-me" className="font-display text-[clamp(1.5rem,2.4vw,1.9rem)] font-bold tracking-[-0.025em]">
              Write to me
            </h2>
            <span className="text-[14px] text-muted">
              <span className="text-accent">*</span> Required
            </span>
          </div>

          {/* flex gap (not space-y) so the hidden status line adds no trailing space */}
          <div className="mt-7 flex flex-col gap-6">
            <fieldset>
              <legend className="text-[15px] font-semibold text-ink">
                What&apos;s it about? <span className="font-normal text-muted">(optional)</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <label
                    key={topic}
                    className="cursor-pointer rounded-full border border-rule bg-paper px-4 py-2 text-[15px] text-ink-soft transition-colors select-none hover:border-accent hover:text-ink has-checked:border-neon has-checked:bg-neon has-checked:font-medium has-checked:text-night has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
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

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[30ch] text-[14px] text-muted">
                {FORM_ENDPOINT
                  ? 'Your message comes straight to my inbox.'
                  : 'Sending opens your email app with the message ready.'}
              </p>
              <Button type="submit" disabled={sending} className="shrink-0 disabled:cursor-wait">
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
                    <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </div>

            <div
              role="status"
              aria-live="polite"
              className={`${statusMessages[status] ? '' : 'sr-only'} ${
                status === 'error' ? 'border-danger text-danger' : 'border-line text-ink'
              } rounded-xl border bg-paper px-4 py-3 text-[15px]`}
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
      </section>
    </Container>
  );
}
