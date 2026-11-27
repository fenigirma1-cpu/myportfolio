import { useState, type FormEvent } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, useReveal } from '@/hooks/useReveal';
import { profile } from '@/data/portfolio';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

type Status = 'idle' | 'error' | 'sent';

const empty: FormState = { name: '', email: '', subject: '', message: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.subject.trim()) errors.subject = 'Please add a subject.';
  if (!values.message.trim()) errors.message = 'Please write a message.';
  else if (values.message.trim().length < 10)
    errors.message = 'Your message should be at least 10 characters.';
  return errors;
}

export function Contact() {
  const ref = useReveal<HTMLElement>();
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: e.target.value };
      setValues(next);
      if (touched[field]) {
        setErrors(validate(next));
      }
    };

  const blur = (field: keyof FormState) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(found).length > 0) {
      setStatus('error');
      return;
    }

    // No backend / email service is configured yet, so we do not pretend
    // to send. We show an honest message and offer a mailto link instead.
    setStatus('sent');
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  const inputBase =
    'w-full rounded-xl border bg-bg/60 px-4 py-3 text-sm text-white placeholder:text-ink-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent/60';
  const borderFor = (f: keyof FormState) =>
    errors[f] && touched[f] ? 'border-red-400/60' : 'border-white/10 focus:border-brand-accent/50';

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    values.subject || 'Portfolio enquiry',
  )}&body=${encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)}`;

  return (
    <section id="contact" ref={ref} className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Let's <span className="gradient-text">work together</span>
              </>
            }
            description="Have a project in mind or a role to fill? Send a message and I'll get back to you."
          />
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Info column */}
          <Reveal>
            <div className="card-surface h-full p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-white">Get in touch</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                I'm open to freelance work, collaborations, and full-time opportunities.
                The fastest way to reach me is by email.
              </p>

              <ul className="mt-6 space-y-4">
                <li>
                  <a
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-white"
>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                      <Mail size={18} />
                    </span>
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                      <Github size={18} />
                    </span>
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                      <Linkedin size={18} />
                    </span>
                    LinkedIn
                  </a>
                </li>
              </ul>

              <div className="mt-8 rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4 text-xs leading-relaxed text-ink-muted">
                Tip: the contact form isn't connected to an email service yet. Use the
                button after submitting to send your message through your email app.
              </div>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={80}>
            <form
              noValidate
              onSubmit={onSubmit}
              className="card-surface h-full p-6 sm:p-7"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-white">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={update('name')}
                    onBlur={blur('name')}
                    className={`${inputBase} ${borderFor('name')}`}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name && touched.name)}
                  />
                  {errors.name && touched.name && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={update('email')}
                    onBlur={blur('email')}
                    className={`${inputBase} ${borderFor('email')}`}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email && touched.email)}
                  />
                  {errors.email && touched.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-white">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={update('subject')}
                  onBlur={blur('subject')}
                  className={`${inputBase} ${borderFor('subject')}`}
                  placeholder="What is this about?"
                  aria-invalid={Boolean(errors.subject && touched.subject)}
                />
                {errors.subject && touched.subject && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={update('message')}
                  onBlur={blur('message')}
                  className={`${inputBase} ${borderFor('message')} resize-none`}
                  placeholder="Tell me about your project or enquiry…"
                  aria-invalid={Boolean(errors.message && touched.message)}
                />
                {errors.message && touched.message && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Status messages */}
              {status === 'error' && (
                <div
                  className="mt-5 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200"
                  role="alert"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  Please fix the highlighted fields and try again.
                </div>
              )}

              {status === 'sent' && (
                <div
                  className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm"
                  role="status"
                >
                  <div className="flex items-start gap-2 text-emerald-200">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                    <p>
                      Thanks, {values.name.split(' ')[0] || 'there'}! Your message is ready.
                      Since no email service is connected yet, click below to send it through
                      your email app.
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-accent"
                    >
                      <Send size={15} />
                      Open in email app
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    >
                      Write another
                    </button>
                  </div>
                </div>
              )}

              {status !== 'sent' && (
                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-base font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-accent hover:shadow-[0_14px_40px_-12px_rgba(37,99,235,0.8)] sm:w-auto"
                >
                  <Send size={18} />
                  Send Message
                </button>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
