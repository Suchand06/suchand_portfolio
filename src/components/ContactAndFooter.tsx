import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormInput, buildMailtoUrl, validateContactForm } from '../utils/portfolioLogic';
import { PAINT_COLORS, PaintColor, accentStyle, paintVar } from '../lib/paint';
import { scrollToSection, scrollToTop } from '../lib/smoothScroll';
import { Scribble } from './street/Scribble';
import { SprayBlob } from './street/SprayBlob';
import { Reveal } from './ui/Reveal';

const PROFILES: { label: string; href: string; icon: React.ElementType; color: PaintColor; handle: string }[] = [
  { label: 'GitHub', href: PERSONAL_INFO.links.github, icon: Github, color: 'lime', handle: 'github.com/Suchand06' },
  { label: 'LinkedIn', href: PERSONAL_INFO.links.linkedin, icon: Linkedin, color: 'blue', handle: 'in/suchand-c-achar' },
  { label: 'LeetCode', href: PERSONAL_INFO.links.leetcode, icon: Code2, color: 'yellow', handle: 'leetcode.com/u/uZggT8ZDkd' },
];

const EMPTY_FORM: ContactFormInput = { name: '', email: '', subject: '', message: '' };

const fieldClass =
  'w-full border-2 border-ink bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink/40 shadow-hard-sm transition-[box-shadow,transform] focus:-translate-x-0.5 focus:-translate-y-0.5 focus:shadow-[5px_5px_0_0_var(--color-paint-pink)] focus:outline-none aria-[invalid=true]:border-[#d0021b]';

/* ================================== CONTACT ================================= */

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactFormInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormInput]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedMailto(null);
      const firstInvalid = (Object.keys(validation.errors) as (keyof ContactFormInput)[])[0];
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setErrors({});
    const mailto = buildMailtoUrl(PERSONAL_INFO.email, form);
    setPreparedMailto(mailto);
    window.location.href = mailto;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const field = (
    name: keyof ContactFormInput,
    label: string,
    input: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>>
  ) => (
    <div className="space-y-2">
      <label htmlFor={`contact-${name}`} className="label-mono block text-ink">
        {label}
      </label>
      {React.cloneElement(input, {
        id: `contact-${name}`,
        name,
        value: form[name],
        onChange: handleChange,
        'aria-invalid': errors[name] ? true : undefined,
        'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
        className: fieldClass,
      } as React.InputHTMLAttributes<HTMLInputElement>)}
      {errors[name] && (
        <p id={`contact-${name}-error`} className="flex items-center gap-1.5 text-sm font-semibold text-[#c0001a]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-asphalt pt-24 text-paper sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-bricks-light absolute inset-0" />
        <div className="bg-grain absolute inset-0 opacity-[0.07] mix-blend-screen" />
        <SprayBlob color="pink" seed={131} className="absolute -right-32 top-[30%] w-[42vw] max-w-[560px] opacity-25" />
        <SprayBlob color="blue" seed={137} className="absolute -left-32 bottom-0 w-[40vw] max-w-[520px] opacity-25" />
      </div>

      {/* Giant CTA */}
      <div className="relative border-y-2 border-paper/10">
        <a
          href={PERSONAL_INFO.links.email}
          className="group/cta relative block overflow-hidden px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
          data-cursor-label="Say hi"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-left scale-x-0 bg-paint-yellow transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/cta:scale-x-100 group-focus-visible/cta:scale-x-100"
          />
          <span className="relative mx-auto flex max-w-[1320px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <span>
              <span className="label-mono flex items-center gap-3 text-paper transition-colors group-hover/cta:text-ink">
                <span className="font-poster grid h-9 min-w-9 place-items-center border-2 border-ink bg-paint-pink px-1.5 text-lg text-ink">
                  09
                </span>
                Get in touch
              </span>
              <span
                id="contact-title"
                role="heading"
                aria-level={2}
                className="font-poster mt-6 block text-[clamp(3.2rem,9.5vw,9.5rem)] text-paper transition-colors duration-300 group-hover/cta:text-ink"
              >
                Let&apos;s build something{' '}
                <span className="text-paint-pink transition-colors duration-300 group-hover/cta:text-ink">together.</span>
              </span>
            </span>
            <span className="flex items-center gap-4 text-paper transition-[color,translate] duration-300 group-hover/cta:translate-x-2 group-hover/cta:text-ink">
              <span className="label-mono hidden sm:inline">{PERSONAL_INFO.email}</span>
              <span className="grid h-16 w-16 place-items-center border-2 border-current sm:h-20 sm:w-20">
                <ArrowUpRight className="h-8 w-8 transition-transform duration-300 group-hover/cta:rotate-45" aria-hidden="true" />
              </span>
            </span>
          </span>
        </a>
      </div>

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Direct details */}
        <div className="space-y-8 lg:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-paper/80">
            I&apos;m always interested in connecting with developers, exploring new technologies, and working on
            meaningful software projects.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-2 border-paper/15 bg-asphalt-2 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center border-2 border-ink bg-paint-pink text-ink">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="label-mono text-paper/55">Direct email</p>
                  <a
                    href={PERSONAL_INFO.links.email}
                    className="block break-all font-semibold text-paper underline decoration-paint-pink decoration-2 underline-offset-4 hover:text-paint-pink"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="btn btn-sm btn-yellow shrink-0"
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center gap-3 border-2 border-paper/15 bg-asphalt-2 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center border-2 border-ink bg-paint-lime text-ink">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="label-mono text-paper/55">Location</p>
                <p className="font-semibold">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="label-mono mb-4 text-paper/55">Developer profiles</p>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {PROFILES.map(({ label, href, icon: Icon, color, handle }, i) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="group flex h-full items-center justify-between gap-3 border-2 border-ink bg-(--accent) px-4 py-3 text-(--accent-on) shadow-[4px_4px_0_0_var(--color-paper)] transition-[translate,rotate,box-shadow] duration-200 hover:-translate-y-1 hover:rotate-[-2deg] hover:shadow-[6px_6px_0_0_var(--color-paper)]"
                    style={accentStyle(color, { rotate: `${[-1.5, 1, -0.5][i]}deg` })}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="font-poster block text-xl leading-none">{label}</span>
                        <span className="block truncate font-mono text-[10px] opacity-75">{handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-45" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form */}
        <Reveal rotate={0.8} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-title"
            className="poster relative space-y-6 p-6 text-ink shadow-[12px_12px_0_0_var(--color-paint-pink)] sm:p-9"
          >
            <span className="tape -top-3 left-10 -rotate-6" />
            <span className="tape tape-lime -top-3 right-10 rotate-[5deg]" />
            <div className="border-b-2 border-dashed border-ink/25 pb-5">
              <h3 id="contact-form-title" className="font-poster text-4xl sm:text-5xl">
                Send a direct message
              </h3>
              <p className="mt-2 text-sm text-ink/70">
                Validates your details and opens your mail client addressed to{' '}
                <span className="font-mono font-semibold text-ink">{PERSONAL_INFO.email}</span>.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {field('name', 'Name', <input type="text" autoComplete="name" placeholder="Your name" />)}
              {field('email', 'Email', <input type="email" autoComplete="email" placeholder="you@example.com" />)}
            </div>
            {field(
              'subject',
              'Subject',
              <input type="text" placeholder="Software Engineering Opportunity / Project Collaboration" />
            )}
            <div className="space-y-2">
              <label htmlFor="contact-message" className="label-mono block text-ink">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your team, project, or question..."
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${fieldClass} resize-y`}
              />
              {errors.message && (
                <p id="contact-message-error" className="flex items-center gap-1.5 text-sm font-semibold text-[#c0001a]">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button type="submit" className="btn btn-pink">
                <Send className="h-4 w-4" />
                Send message
              </button>
              {preparedMailto && (
                <p role="status" className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Mail draft prepared.
                  <a href={preparedMailto} className="underline decoration-paint-pink decoration-2 underline-offset-4">
                    Click here if your mail client did not open
                  </a>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

/* ================================== FOOTER ================================== */

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const footerLinks = [...NAV_ITEMS.slice(0, 6), { id: 'beyond', label: 'Beyond the code' }, NAV_ITEMS[6]];

  return (
    <footer className="relative overflow-hidden border-t-2 border-paper/10 bg-asphalt text-paper">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 pb-10 pt-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <p className="font-tag text-6xl leading-none text-paint-yellow" style={{ rotate: '-5deg' }}>
            {PERSONAL_INFO.brand}
          </p>
          <p className="label-mono mt-5 text-paper/70">{PERSONAL_INFO.footerTagline}</p>
          <Scribble variant="zigzag" color="pink" strokeWidth={3} className="mt-4 h-4 w-32" />
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="label-mono mb-4 text-paper/45">Navigate</p>
          <ul className="space-y-1">
            {footerLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="label-mono -mx-2 inline-block px-2 py-1.5 text-paper transition-colors hover:bg-paint-yellow hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="label-mono mb-4 text-paper/45">Elsewhere</p>
          <ul className="space-y-1">
            {[...PROFILES, { label: 'Email', href: PERSONAL_INFO.links.email, color: 'pink' as PaintColor }].map(
              (profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    {...(profile.label === 'Email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="label-mono group -mx-2 inline-flex items-center gap-2 px-2 py-1.5 text-paper transition-colors hover:bg-(--accent) hover:text-(--accent-on)"
                    style={accentStyle(profile.color)}
                  >
                    {profile.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="lg:col-span-2 lg:text-right">
          <button type="button" onClick={scrollToTop} className="btn btn-yellow btn-sm group">
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
            Back to top
          </button>
        </div>
      </div>

      {/* Signature */}
      <p
        aria-hidden="true"
        className="font-poster select-none whitespace-nowrap px-3 text-center text-[11.5vw] leading-[0.85] tracking-tight"
      >
        {PERSONAL_INFO.fullName.toUpperCase().split('').map((ch, i) =>
          ch === ' ' ? (
            <span key={i}> </span>
          ) : (
            <span
              key={i}
              className="text-outline inline-block transition-[color,translate] duration-200 hover:-translate-y-2 hover:[color:var(--c)]"
              style={
                {
                  '--stroke-c': 'rgb(251 248 241 / 0.22)',
                  '--stroke-w': '1.5px',
                  '--c': paintVar(PAINT_COLORS[i % PAINT_COLORS.length]),
                } as React.CSSProperties
              }
            >
              {ch}
            </span>
          )
        )}
      </p>

      <div className="border-t-2 border-paper/10">
        <div className="label-mono mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-paper/55 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <span>
            © {year} {PERSONAL_INFO.fullName}. All rights reserved.
          </span>
          <span>{PERSONAL_INFO.location}</span>
          <span>Built with React, Tailwind CSS &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
};

/** Kept for backwards compatibility with the original single export. */
export const ContactAndFooter: React.FC = () => (
  <>
    <ContactSection />
    <Footer />
  </>
);
