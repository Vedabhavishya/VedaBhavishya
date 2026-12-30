import { useState } from 'react';
import { Save } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { Field, Input, PrimaryButton, SectionCard } from '../AdminUI';

export default function ContactAdmin({ notify }) {
  const {
    data: { profile },
    updateSection,
  } = usePortfolio();

  const [form, setForm] = useState({
    email: profile.socials.email || '',
    emailIsPlaceholder: Boolean(profile.socials.emailIsPlaceholder),
    linkedin: profile.socials.linkedin || '',
    linkedinIsPlaceholder: Boolean(profile.socials.linkedinIsPlaceholder),
    github: profile.socials.github || '',
    githubIsPlaceholder: Boolean(profile.socials.githubIsPlaceholder),
    contactFormEndpoint: profile.contactFormEndpoint || '',
  });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.email.trim()) {
      notify('Email address cannot be empty.', 'error');
      return;
    }

    const res = await updateSection('profile', (prev) => ({
      ...prev,
      contactFormEndpoint: form.contactFormEndpoint.trim(),
      socials: {
        email: form.email.trim(),
        emailIsPlaceholder: form.emailIsPlaceholder,
        linkedin: form.linkedin.trim() || prev.socials.linkedin,
        linkedinIsPlaceholder: form.linkedinIsPlaceholder,
        github: form.github.trim() || prev.socials.github,
        githubIsPlaceholder: form.githubIsPlaceholder,
      },
    }));

    if (res.ok) notify('Contact & social links saved.');
    else notify(res.error, 'error');
  };

  return (
    <form onSubmit={handleSave}>
      <SectionCard
        title="Contact & Social Links"
        subtitle="Updates links across the Hero, Contact section, and Footer."
        action={
          <PrimaryButton type="submit">
            <Save className="h-3.5 w-3.5" />
            Save Links
          </PrimaryButton>
        }
      >
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-3">
            <Field label="Email Address" required>
              <Input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => {
                  const value = e.target.value;
                  setForm({
                    ...form,
                    email: value,
                    emailIsPlaceholder: value.trim() === 'your.email@example.com',
                  });
                }}
              />
            </Field>
            <label className="inline-flex items-center gap-2 text-xs text-[#b5b6cb]">
              <input
                type="checkbox"
                checked={form.emailIsPlaceholder}
                onChange={(e) =>
                  setForm({ ...form, emailIsPlaceholder: e.target.checked })
                }
                className="h-3.5 w-3.5 accent-violet-500"
              />
              Mark email as placeholder
            </label>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-3">
            <Field label="LinkedIn Profile URL">
              <Input
                placeholder="https://www.linkedin.com/in/..."
                value={form.linkedin}
                onChange={(e) => {
                  const value = e.target.value;
                  setForm({
                    ...form,
                    linkedin: value,
                    linkedinIsPlaceholder: value.includes('your-profile'),
                  });
                }}
              />
            </Field>
            <label className="inline-flex items-center gap-2 text-xs text-[#b5b6cb]">
              <input
                type="checkbox"
                checked={form.linkedinIsPlaceholder}
                onChange={(e) =>
                  setForm({ ...form, linkedinIsPlaceholder: e.target.checked })
                }
                className="h-3.5 w-3.5 accent-violet-500"
              />
              Mark LinkedIn URL as placeholder
            </label>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-3">
            <Field label="GitHub Profile URL">
              <Input
                placeholder="https://github.com/..."
                value={form.github}
                onChange={(e) => {
                  const value = e.target.value;
                  setForm({
                    ...form,
                    github: value,
                    githubIsPlaceholder: value.includes('your-username'),
                  });
                }}
              />
            </Field>
            <label className="inline-flex items-center gap-2 text-xs text-[#b5b6cb]">
              <input
                type="checkbox"
                checked={form.githubIsPlaceholder}
                onChange={(e) =>
                  setForm({ ...form, githubIsPlaceholder: e.target.checked })
                }
                className="h-3.5 w-3.5 accent-violet-500"
              />
              Mark GitHub URL as placeholder
            </label>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
            <Field
              label="Custom Form Endpoint (Optional Override)"
              hint="Leave empty to automatically deliver form messages to the Email Address above via FormSubmit (requires one-time email activation). Or paste a Formspree / Web3Forms URL here."
            >
              <Input
                placeholder="https://formspree.io/f/..."
                value={form.contactFormEndpoint}
                onChange={(e) =>
                  setForm({ ...form, contactFormEndpoint: e.target.value })
                }
              />
            </Field>
          </div>
        </div>
      </SectionCard>
    </form>
  );
}
