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
import { scrollToSection, scrollToTop } from '../lib/smoothScroll';
import { Reveal } from './ui/Reveal';

const PROFILES: { label: string; href: string; icon: React.ElementType; handle: string }[] = [
  { label: 'GitHub', href: PERSONAL_INFO.links.github, icon: Github, handle: 'github.com/Suchand06' },
  { label: 'LinkedIn', href: PERSONAL_INFO.links.linkedin, icon: Linkedin, handle: 'in/suchand-c-achar' },
  { label: 'LeetCode', href: PERSONAL_INFO.links.leetcode, icon: Code2, handle: 'leetcode.com/u/uZggT8ZDkd' },
];

const EMPTY_FORM: ContactFormInput = { name: '', email: '', subject: '', message: '' };

// Invalid fields get a heavier double rule (not colour) plus a text error.
const fieldClass =
  'w-full border-2 border-ink bg-chalk px-4 py-3 text-[15px] text-ink placeholder:text-steel/70 shadow-hard-sm transition-[box-shadow,transform] focus:-translate-x-0.5 focus:-translate-y-0.5 focus:shadow-[5px_5px_0_0_var(--color-ink)] focus:outline-none aria-[invalid=true]:border-[4px] aria-[invalid=true]:border-double';

const FieldError: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <p id={id} className="inline-flex items-center gap-1.5 bg-ink px-2 py-1 text-sm font-semibold text-paper">
    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
    {children}
  </p>
);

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
      {errors[name] && <FieldError id={`contact-${name}-error`}>{errors[name]}</FieldError>}
    </div>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="theme-dark relative pt-24 sm:pt-32">
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />

      {/* Giant CTA — floods white on hover */}
      <div className="relative border-y border-(--line)">
        <a
          href={PERSONAL_INFO.links.email}
          className="group/cta relative block overflow-hidden py-14 sm:py-20"
          data-cursor-label="Say hi"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-left scale-x-0 bg-paper transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/cta:scale-x-100 group-focus-visible/cta:scale-x-100"
          />
          <span className="relative mx-auto flex max-w-[1320px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
            <span className="min-w-0">
              <span className="label-mono flex items-center gap-3 text-paper transition-colors group-hover/cta:text-ink">
                <span className="grid h-8 min-w-8 place-items-center bg-paper px-1.5 font-bold text-ink transition-colors group-hover/cta:bg-ink group-hover/cta:text-paper">
                  09
                </span>
                Get in touch
              </span>
              <span
                id="contact-title"
                role="heading"
                aria-level={2}
                className="font-display mt-7 block text-[clamp(3.2rem,9.5vw,9.5rem)] text-paper transition-colors duration-300 group-hover/cta:text-ink"
              >
                Let&apos;s build something{' '}
                <span
                  className="text-outline transition-colors duration-300 group-hover/cta:text-ink group-hover/cta:[--stroke-c:var(--color-ink)]"
                  style={{ '--stroke-w': '2px' } as React.CSSProperties}
                >
                  together.
                </span>
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-4 text-paper transition-[color,translate] duration-300 group-hover/cta:translate-x-2 group-hover/cta:text-ink">
              <span className="label-mono hidden xl:inline">{PERSONAL_INFO.email}</span>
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
          <p className="max-w-md text-lg leading-relaxed text-ash">
            I&apos;m always interested in connecting with developers, exploring new technologies, and working on
            meaningful software projects.
          </p>

          <div className="space-y-4">
            <div className="card-dark flex items-center justify-between gap-3 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-paper text-ink">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="label-mono text-ash">Direct email</p>
                  <a
                    href={PERSONAL_INFO.links.email}
                    className="block break-all font-semibold text-paper underline decoration-paper/40 decoration-2 underline-offset-4 hover:decoration-paper"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="btn btn-sm btn-light shrink-0"
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="card-dark flex items-center gap-3 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center border border-paper/40">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="label-mono text-ash">Location</p>
                <p className="font-semibold">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="label-mono mb-4 text-ash">Developer profiles</p>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {PROFILES.map(({ label, href, icon: Icon, handle }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="group flex h-full items-center justify-between gap-3 border border-paper/30 px-4 py-3 transition-colors duration-200 hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="font-display block text-xl leading-none">{label}</span>
                        <span className="mt-1 block truncate font-mono text-[10px] opacity-70">{handle}</span>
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
        <Reveal className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-title"
            className="card relative space-y-6 p-6 shadow-[12px_12px_0_0_var(--color-steel)] sm:p-9"
          >
            <div className="border-b border-ink/20 pb-5">
              <h3 id="contact-form-title" className="font-display text-4xl sm:text-5xl">
                Send a direct message
              </h3>
              <p className="mt-3 text-sm text-steel">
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
              {errors.message && <FieldError id="contact-message-error">{errors.message}</FieldError>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button type="submit" className="btn btn-solid">
                <Send className="h-4 w-4" />
                Send message
              </button>
              {preparedMailto && (
                <p role="status" className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Mail draft prepared.
                  <a href={preparedMailto} className="underline decoration-2 underline-offset-4">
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
    <footer className="theme-dark relative overflow-hidden border-t border-(--line)">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 pb-10 pt-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <p className="font-display inline-block bg-paper px-3 py-2 text-5xl leading-none text-ink">
            {PERSONAL_INFO.brand}
          </p>
          <p className="label-mono mt-6 text-ash">{PERSONAL_INFO.footerTagline}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="label-mono mb-4 text-ash">Navigate</p>
          <ul className="space-y-1">
            {footerLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="label-mono -mx-2 inline-block px-2 py-1.5 text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="label-mono mb-4 text-ash">Elsewhere</p>
          <ul className="space-y-1">
            {[...PROFILES, { label: 'Email', href: PERSONAL_INFO.links.email }].map(
              (profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    {...(profile.label === 'Email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="label-mono group -mx-2 inline-flex items-center gap-2 px-2 py-1.5 text-paper transition-colors hover:bg-paper hover:text-ink"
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
          <button type="button" onClick={scrollToTop} className="btn btn-light btn-sm group">
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
            Back to top
          </button>
        </div>
      </div>

      {/* Signature */}
      <p
        aria-hidden="true"
        className="font-display select-none whitespace-nowrap px-3 text-center text-[10vw] leading-[0.85]"
      >
        {PERSONAL_INFO.fullName.toUpperCase().split('').map((ch, i) =>
          ch === ' ' ? (
            <span key={i}> </span>
          ) : (
            <span
              key={i}
              className="text-outline inline-block transition-[color,translate] duration-200 hover:-translate-y-2 hover:text-paper"
              style={{ '--stroke-c': 'rgb(242 242 242 / 0.22)', '--stroke-w': '1.5px' } as React.CSSProperties}
            >
              {ch}
            </span>
          )
        )}
      </p>

      <div className="border-t border-(--line)">
        <div className="label-mono mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-ash sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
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
