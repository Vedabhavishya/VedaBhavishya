import { useState } from 'react';
import { Plus, Save, Trash2, Upload, X } from 'lucide-react';
import {
  getAutoSnapshotStats,
  isAutoStatLabel,
  usePortfolio,
} from '../../../context/PortfolioContext';
import {
  Field,
  Input,
  PrimaryButton,
  SecondaryButton,
  SectionCard,
  Select,
  TextArea,
  linesToArray,
} from '../AdminUI';

const HIGHLIGHT_ICONS = ['Lightbulb', 'BookOpen', 'Layers', 'Rocket'];

export default function ProfileAboutAdmin({ notify }) {
  const { data, updateSection, uploadPhotoFile } = usePortfolio();

  const [profileForm, setProfileForm] = useState({
    initials: data.profile.initials,
    fullName: data.profile.fullName,
    greeting: data.profile.greeting,
    tagline: data.profile.tagline,
    degree: data.profile.degree,
    college: data.profile.college,
    cgpa: data.profile.cgpa,
    heroDescription: data.profile.heroDescription,
    heroVisual: data.profile.heroVisual || '',
    rotatingRolesText: (data.profile.rotatingRoles || []).join('\n'),
  });

  const autoStats = getAutoSnapshotStats(data);

  const [aboutForm, setAboutForm] = useState({
    heading: data.about.heading,
    subtitle: data.about.subtitle,
    paragraphsText: (data.about.paragraphs || []).join('\n\n'),
    customStats: (data.about.snapshotStats || [])
      .filter((s) => !isAutoStatLabel(s.label))
      .map((s) => ({ ...s })),
    highlights: data.about.highlights.map((h) => ({ ...h })),
  });

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify('Please select an image file (PNG, JPG, or WebP).', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notify('Image must be under 5 MB.', 'error');
      return;
    }
    const res = await uploadPhotoFile(file);
    if (res.ok) {
      setProfileForm((prev) => ({ ...prev, heroVisual: res.heroVisual }));
      notify('Profile photo uploaded to server and live immediately!');
    } else {
      notify(res.error, 'error');
    }
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    if (!profileForm.fullName.trim() || !profileForm.tagline.trim() || !profileForm.heroDescription.trim()) {
      notify('Full name, tagline, and hero description cannot be empty.', 'error');
      return;
    }
    const roles = linesToArray(profileForm.rotatingRolesText);
    if (roles.length === 0) {
      notify('Please keep at least one rotating role.', 'error');
      return;
    }

    const res = await updateSection('profile', (prev) => ({
      ...prev,
      initials: profileForm.initials.trim() || prev.initials,
      fullName: profileForm.fullName.trim(),
      greeting: profileForm.greeting.trim() || prev.greeting,
      tagline: profileForm.tagline.trim(),
      degree: profileForm.degree.trim() || prev.degree,
      college: profileForm.college.trim() || prev.college,
      cgpa: profileForm.cgpa.trim() || prev.cgpa,
      heroDescription: profileForm.heroDescription.trim(),
      heroVisual: profileForm.heroVisual.trim(),
      rotatingRoles: roles,
    }));

    if (res.ok) notify('Profile & Hero section saved.');
    else notify(res.error, 'error');
  };

  const saveAbout = async (e) => {
    e.preventDefault();
    const paragraphs = aboutForm.paragraphsText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (!aboutForm.heading.trim() || paragraphs.length === 0) {
      notify('About heading and at least one paragraph are required.', 'error');
      return;
    }

    const validStats = aboutForm.customStats.filter(
      (s) => s.label.trim() && s.value.trim() && !isAutoStatLabel(s.label)
    );
    const validHighlights = aboutForm.highlights.filter(
      (h) => h.title.trim() && h.description.trim()
    );

    const res = await updateSection('about', {
      heading: aboutForm.heading.trim(),
      subtitle: aboutForm.subtitle.trim(),
      paragraphs,
      snapshotStats: validStats,
      highlights: validHighlights,
    });

    if (res.ok) notify('About section saved.');
    else notify(res.error, 'error');
  };

  return (
    <div className="space-y-6">
      {/* Profile & Hero Form */}
      <form onSubmit={saveProfile}>
        <SectionCard
          title="Profile & Hero Section"
          subtitle="Updates the hero banner, navbar initials, rotating roles, and profile visual."
          action={
            <PrimaryButton type="submit">
              <Save className="h-3.5 w-3.5" />
              Save Profile
            </PrimaryButton>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Full Name" required>
              <Input
                value={profileForm.fullName}
                onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
              />
            </Field>
            <Field label="Monogram / Initials" required>
              <Input
                maxLength={4}
                value={profileForm.initials}
                onChange={(e) => setProfileForm({ ...profileForm, initials: e.target.value })}
              />
            </Field>
            <Field label="Greeting">
              <Input
                value={profileForm.greeting}
                onChange={(e) => setProfileForm({ ...profileForm, greeting: e.target.value })}
              />
            </Field>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Professional Tagline" required>
              <Input
                value={profileForm.tagline}
                onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })}
              />
            </Field>
            <Field label="Degree">
              <Input
                value={profileForm.degree}
                onChange={(e) => setProfileForm({ ...profileForm, degree: e.target.value })}
              />
            </Field>
            <Field label="College / University">
              <Input
                value={profileForm.college}
                onChange={(e) => setProfileForm({ ...profileForm, college: e.target.value })}
              />
            </Field>
            <Field label="CGPA">
              <Input
                value={profileForm.cgpa}
                onChange={(e) => setProfileForm({ ...profileForm, cgpa: e.target.value })}
              />
            </Field>
          </div>

          <div className="mt-4">
            <Field label="Hero Description" required>
              <TextArea
                rows={4}
                value={profileForm.heroDescription}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, heroDescription: e.target.value })
                }
              />
            </Field>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Field
              label="Rotating Roles"
              hint="One role per line."
              required
            >
              <TextArea
                rows={6}
                value={profileForm.rotatingRolesText}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, rotatingRolesText: e.target.value })
                }
              />
            </Field>

            <Field
              label="Profile Photo (Optional)"
              hint="Paste an image URL or upload an image (max 5 MB, stored on server). Leave empty for the default VB emblem."
            >
              <div className="space-y-2.5">
                <Input
                  placeholder="https://... or /images/profile.jpg"
                  value={profileForm.heroVisual.startsWith('data:') ? '' : profileForm.heroVisual}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, heroVisual: e.target.value })
                  }
                />
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#d7d8e6] transition-colors hover:border-violet-400/45 hover:text-white">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {profileForm.heroVisual && (
                    <SecondaryButton
                      onClick={() => setProfileForm({ ...profileForm, heroVisual: '' })}
                    >
                      <X className="h-3.5 w-3.5" />
                      Clear Photo
                    </SecondaryButton>
                  )}
                </div>
                {profileForm.heroVisual && (
                  <div className="mt-2 h-24 w-24 overflow-hidden rounded-2xl border border-white/12 bg-[#0a0b13]">
                    <img
                      src={profileForm.heroVisual}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </Field>
          </div>
        </SectionCard>
      </form>

      {/* About Section Form */}
      <form onSubmit={saveAbout}>
        <SectionCard
          title="About Me Section"
          subtitle="Manage your bio paragraphs, snapshot numbers, and highlight cards."
          action={
            <PrimaryButton type="submit">
              <Save className="h-3.5 w-3.5" />
              Save About
            </PrimaryButton>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Section Heading" required>
              <Input
                value={aboutForm.heading}
                onChange={(e) => setAboutForm({ ...aboutForm, heading: e.target.value })}
              />
            </Field>
            <Field label="Subtitle">
              <Input
                value={aboutForm.subtitle}
                onChange={(e) => setAboutForm({ ...aboutForm, subtitle: e.target.value })}
              />
            </Field>
          </div>

          <div className="mt-4">
            <Field
              label="Bio Paragraphs"
              hint="Separate paragraphs with a blank line."
              required
            >
              <TextArea
                rows={7}
                value={aboutForm.paragraphsText}
                onChange={(e) =>
                  setAboutForm({ ...aboutForm, paragraphsText: e.target.value })
                }
              />
            </Field>
          </div>

          {/* Snapshot Stats (Auto-calculated + optional custom stats) */}
          <div className="mt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">
                  Snapshot Stats
                </h3>
                <p className="text-[11.5px] text-[#8a8ca3]">
                  These four stats update automatically from your live portfolio data.
                </p>
              </div>
              <SecondaryButton
                onClick={() =>
                  setAboutForm({
                    ...aboutForm,
                    customStats: [
                      ...aboutForm.customStats,
                      { label: '', value: '' },
                    ],
                  })
                }
              >
                <Plus className="h-3.5 w-3.5" />
                Add Custom Stat
              </SecondaryButton>
            </div>

            {/* Read-only live auto stats */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {autoStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-violet-400/20 bg-violet-500/[0.06] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-2xl font-bold tracking-tight text-gradient-accent">
                      {stat.value}
                    </p>
                    <span className="rounded-full border border-violet-400/25 bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium tracking-wider text-violet-200 uppercase">
                      Auto
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-white">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[#9597b0]">
                    {stat.source}
                  </p>
                </div>
              ))}
            </div>

            {/* Optional extra custom stats */}
            {aboutForm.customStats.length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {aboutForm.customStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="space-y-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3"
                  >
                    <Input
                      placeholder="Value"
                      value={stat.value}
                      onChange={(e) => {
                        const next = [...aboutForm.customStats];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setAboutForm({ ...aboutForm, customStats: next });
                      }}
                    />
                    <div className="flex items-center gap-1.5">
                      <Input
                        placeholder="Custom label"
                        value={stat.label}
                        onChange={(e) => {
                          const next = [...aboutForm.customStats];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setAboutForm({ ...aboutForm, customStats: next });
                        }}
                      />
                      <button
                        type="button"
                        aria-label="Remove stat"
                        onClick={() =>
                          setAboutForm({
                            ...aboutForm,
                            customStats: aboutForm.customStats.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="shrink-0 rounded-lg p-2 text-[#8a8ca3] transition-colors hover:bg-rose-500/15 hover:text-rose-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Highlight Cards */}
          <div className="mt-6">
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-white">
                Highlight Cards
              </h3>
              <SecondaryButton
                onClick={() =>
                  setAboutForm({
                    ...aboutForm,
                    highlights: [
                      ...aboutForm.highlights,
                      { title: '', description: '', icon: 'Lightbulb' },
                    ],
                  })
                }
              >
                <Plus className="h-3.5 w-3.5" />
                Add Card
              </SecondaryButton>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {aboutForm.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="space-y-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                >
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Title"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...aboutForm.highlights];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setAboutForm({ ...aboutForm, highlights: next });
                      }}
                    />
                    <Select
                      className="w-36 shrink-0"
                      value={item.icon}
                      onChange={(e) => {
                        const next = [...aboutForm.highlights];
                        next[idx] = { ...next[idx], icon: e.target.value };
                        setAboutForm({ ...aboutForm, highlights: next });
                      }}
                    >
                      {HIGHLIGHT_ICONS.map((ic) => (
                        <option key={ic} value={ic}>
                          {ic}
                        </option>
                      ))}
                    </Select>
                    <button
                      type="button"
                      aria-label="Remove highlight card"
                      onClick={() =>
                        setAboutForm({
                          ...aboutForm,
                          highlights: aboutForm.highlights.filter((_, i) => i !== idx),
                        })
                      }
                      className="shrink-0 rounded-lg p-2 text-[#8a8ca3] transition-colors hover:bg-rose-500/15 hover:text-rose-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <TextArea
                    rows={2}
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) => {
                      const next = [...aboutForm.highlights];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setAboutForm({ ...aboutForm, highlights: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </form>
    </div>
  );
}
