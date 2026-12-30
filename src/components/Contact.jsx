import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeader from './SectionHeader';

const COUNTRY_CODES = [
  { code: '+91', label: 'IN +91' },
  { code: '+1', label: 'US/CA +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+61', label: 'AU +61' },
  { code: '+971', label: 'AE +971' },
  { code: '+65', label: 'SG +65' },
  { code: '+49', label: 'DE +49' },
  { code: '+81', label: 'JP +81' },
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  countryCode: '+91',
  phone: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const {
    data: { profile: PROFILE },
  } = usePortfolio();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error | unconfigured
  const [feedback, setFeedback] = useState('');
  const [slowSubmit, setSlowSubmit] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    } else if (form.fullName.trim().length < 2) {
      next.fullName = 'Name should be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (form.phone.trim()) {
      if (!/^\d{10}$/.test(form.phone.trim())) {
        next.phone = 'Please enter a valid 10-digit mobile number.';
      }
    }

    if (!form.subject.trim()) {
      next.subject = 'Please add a short subject.';
    }

    if (!form.message.trim()) {
      next.message = 'Please write your message.';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }

    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue =
      name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status === 'error' || status === 'unconfigured' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const formattedPhone = form.phone.trim()
    ? `${form.countryCode} ${form.phone.trim()}`
    : '';

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry');
    const phoneLine = formattedPhone ? `\nMobile: ${formattedPhone}` : '';
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nEmail: ${form.email}${phoneLine}\n\n${form.message}`
    );
    return `mailto:${PROFILE.socials.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const rawEndpoint = (PROFILE.contactFormEndpoint || '').trim();
    const isUuidKey =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        rawEndpoint
      );
    const isWeb3Forms =
      isUuidKey || rawEndpoint.includes('api.web3forms.com');
    const hasCustomUrl = Boolean(rawEndpoint) && !isUuidKey;
    const recipientEmail = (PROFILE.socials.email || '').trim();
    const hasRealEmail =
      Boolean(recipientEmail) && recipientEmail !== 'your.email@example.com';

    // Never simulate a successful submission if no real form destination is configured.
    if (!isWeb3Forms && !hasCustomUrl && !hasRealEmail) {
      setStatus('unconfigured');
      setFeedback(
        'Please set your real email address or Web3Forms key in Admin Panel → Contact & Social Links before submitting.'
      );
      return;
    }

    const endpoint = isWeb3Forms
      ? 'https://api.web3forms.com/submit'
      : hasCustomUrl
        ? rawEndpoint
        : `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`;

    setStatus('submitting');
    setFeedback('');
    setSlowSubmit(false);
    const slowTimer = setTimeout(() => setSlowSubmit(true), 2500);

    try {
      const payload = isWeb3Forms
        ? {
            access_key: isUuidKey
              ? rawEndpoint
              : '9f4e04ec-8f45-4819-8f8d-8b9b63731226',
            from_name: `${PROFILE.fullName} Portfolio`,
            name: form.fullName.trim(),
            email: form.email.trim(),
            phone: formattedPhone || 'Not provided',
            subject: `[Portfolio] ${form.subject.trim()}`,
            message: form.message.trim(),
          }
        : hasCustomUrl
          ? {
              name: form.fullName.trim(),
              email: form.email.trim(),
              phone: formattedPhone || 'Not provided',
              subject: form.subject.trim(),
              message: form.message.trim(),
            }
          : {
              name: form.fullName.trim(),
              email: form.email.trim(),
              phone: formattedPhone || 'Not provided',
              _replyto: form.email.trim(),
              _subject: `[Portfolio] ${form.subject.trim()}`,
              subject: form.subject.trim(),
              message: form.message.trim(),
              _template: 'table',
              _captcha: 'false',
            };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000);

      let response;
      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeoutId);
      }

      const data = await response.json().catch(() => null);

      const apiFailed =
        (isWeb3Forms || !hasCustomUrl) &&
        data &&
        (data.success === 'false' || data.success === false);

      if (!response.ok || apiFailed) {
        throw new Error(
          data?.error ||
            data?.message ||
            `Submission failed with status ${response.status}.`
        );
      }

      setStatus('success');
      setFeedback(
        !isWeb3Forms &&
          !hasCustomUrl &&
          typeof data?.message === 'string' &&
          data.message.toLowerCase().includes('activation')
          ? `Almost done! A one-time activation link was sent to ${recipientEmail}. Click it to start receiving form messages.`
          : 'Thank you! Your message has been sent successfully.'
      );
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.name === 'AbortError'
          ? 'The email service took too long to respond (timed out after 25s). Please try again, switch to a Formspree endpoint in Admin Panel, or use the email button below.'
          : err?.message ||
              'Something went wrong while sending your message. Please try again or reach out via email directly.'
      );
    } finally {
      clearTimeout(slowTimer);
      setSlowSubmit(false);
    }
  };

  const isLinkedinPlaceholder =
    Boolean(PROFILE.socials.linkedinIsPlaceholder) &&
    (!PROFILE.socials.linkedin || PROFILE.socials.linkedin.includes('your-profile'));
  const isGithubPlaceholder =
    Boolean(PROFILE.socials.githubIsPlaceholder) &&
    (!PROFILE.socials.github || PROFILE.socials.github.includes('your-username'));

  const contactLinks = [
    {
      label: 'Email',
      value: PROFILE.socials.email,
      href: `mailto:${PROFILE.socials.email}`,
      icon: Mail,
      external: false,
      placeholder: PROFILE.socials.emailIsPlaceholder,
    },
    {
      label: 'LinkedIn',
      value: isLinkedinPlaceholder
        ? 'Connect on LinkedIn (placeholder URL)'
        : 'View LinkedIn Profile',
      href: PROFILE.socials.linkedin,
      icon: Linkedin,
      external: true,
      placeholder: isLinkedinPlaceholder,
    },
    {
      label: 'GitHub',
      value: isGithubPlaceholder
        ? 'Explore GitHub (placeholder URL)'
        : 'View GitHub Profile',
      href: PROFILE.socials.github,
      icon: Github,
      external: true,
      placeholder: isGithubPlaceholder,
    },
  ];

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[#0b0c15] px-4 py-3 text-[15px] text-white placeholder-[#74768f] transition-colors focus:outline-none ${
      errors[field]
        ? 'border-rose-400/65 focus:border-rose-400'
        : 'border-white/10 focus:border-violet-400/70'
    }`;

  return (
    <section id="contact" className="relative pt-8 pb-12 sm:pt-10 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect & Create Something Meaningful."
          subtitle="I'm always excited to connect with professionals, developers, recruiters and technology enthusiasts. Whether it's an opportunity, collaboration or a technical discussion, feel free to reach out."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column: Direct contact links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-[19px] font-semibold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-[15px] leading-[1.68] text-[#b4b6ca] sm:text-[15.5px]">
                Open to internships, full-time opportunities, collaborations, and
                technical discussions across software engineering, AI/ML, and data.
              </p>

              <div className="mt-6 space-y-3">
                {contactLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all duration-200 hover:border-violet-400/40 hover:bg-violet-500/8"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-colors group-hover:border-violet-300/45 group-hover:text-violet-100">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-medium tracking-wider text-[#8d8fa6] uppercase">
                            {item.label}
                          </p>
                          <p className="truncate text-[15px] font-medium text-[#e9eaf2]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-[#6e7087] transition-colors group-hover:text-violet-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right column: Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-[13px] font-medium tracking-wide text-[#d0d1df]"
                  >
                    Full Name <span className="text-violet-300">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputClass('fullName')}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[13px] font-medium tracking-wide text-[#d0d1df]"
                  >
                    Email Address <span className="text-violet-300">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-[13px] font-medium tracking-wide text-[#d0d1df]"
                  >
                    Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="countryCode"
                      aria-label="Country code"
                      value={form.countryCode}
                      onChange={handleChange}
                      className="w-[106px] shrink-0 rounded-xl border border-white/10 bg-[#0b0c15] px-2.5 py-3 text-[14px] text-white transition-colors focus:border-violet-400/70 focus:outline-none"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      aria-invalid={Boolean(errors.phone)}
                      className={inputClass('phone')}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-[13px] font-medium tracking-wide text-[#d0d1df]"
                  >
                    Subject <span className="text-violet-300">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Opportunity, collaboration, or question"
                    aria-invalid={Boolean(errors.subject)}
                    className={inputClass('subject')}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-[13px] font-medium tracking-wide text-[#d0d1df]"
                >
                  Message <span className="text-violet-300">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className={`${inputClass('message')} resize-y`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>{feedback}</p>
                </div>
              )}

              {(status === 'error' || status === 'unconfigured') && (
                <div
                  role="alert"
                  className="mt-5 space-y-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <p>{feedback}</p>
                  </div>
                  {(status === 'unconfigured' || status === 'error') && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in Email Client
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-10px_rgba(139,92,246,0.85)] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {slowSubmit ? 'Delivering email...' : 'Sending...'}
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
