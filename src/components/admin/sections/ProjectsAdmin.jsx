import { useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { PROJECT_FILTERS } from '../../../data/portfolio';
import { usePortfolio } from '../../../context/PortfolioContext';
import {
  DangerButton,
  Field,
  Input,
  PrimaryButton,
  SecondaryButton,
  SectionCard,
  Select,
  TextArea,
  commaToArray,
  linesToArray,
  slugId,
} from '../AdminUI';

const CATEGORY_OPTIONS = PROJECT_FILTERS.filter((f) => f !== 'All Projects');
const VISUAL_OPTIONS = [
  { value: 'cardiovision', label: 'CardioVision (rPPG Signal)' },
  { value: 'ecommerce', label: 'Multi-Tenant E-Commerce (Architecture)' },
  { value: 'eyespy', label: 'EyeSpy (Optical Detection)' },
  { value: 'prognosai', label: 'PrognosAI (Turbine & Curve)' },
];

const EMPTY_PROJECT = {
  id: '',
  title: '',
  shortTitle: '',
  categories: ['Web Development'],
  visualType: 'ecommerce',
  image: '',
  shortDescription: '',
  technologiesText: '',
  githubUrl: '',
  liveUrl: '',
  overview: '',
  problemStatement: '',
  proposedSolution: '',
  keyFeaturesText: '',
  contributionsText: '',
  challengesText: '',
  screenshotCaption: '',
};

export default function ProjectsAdmin({ notify, confirmDelete }) {
  const { data, updateSection } = usePortfolio();
  const [editing, setEditing] = useState(null);

  const startAdd = () => setEditing({ ...EMPTY_PROJECT, isNew: true });

  const startEdit = (proj) =>
    setEditing({
      id: proj.id,
      title: proj.title,
      shortTitle: proj.shortTitle || proj.title,
      categories: proj.categories?.length ? [...proj.categories] : ['Web Development'],
      visualType: proj.visualType || 'cardiovision',
      image: proj.image || '',
      shortDescription: proj.shortDescription || '',
      technologiesText: (proj.technologies || []).join(', '),
      githubUrl: proj.githubUrl || '',
      liveUrl: proj.liveUrl || '',
      overview: proj.overview || '',
      problemStatement: proj.problemStatement || '',
      proposedSolution: proj.proposedSolution || '',
      keyFeaturesText: (proj.keyFeatures || []).join('\n'),
      contributionsText: (proj.contributions || []).join('\n'),
      challengesText: (proj.challenges || []).join('\n'),
      screenshotCaption: proj.screenshots?.[0]?.caption || '',
      hidden: Boolean(proj.hidden),
      isNew: false,
    });

  const toggleCategory = (category) => {
    setEditing((prev) => {
      const exists = prev.categories.includes(category);
      const next = exists
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories: next };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing.title.trim() || !editing.shortDescription.trim()) {
      notify('Project title and short description are required.', 'error');
      return;
    }
    if (editing.categories.length === 0) {
      notify('Please select at least one category.', 'error');
      return;
    }
    const technologies = commaToArray(editing.technologiesText);
    if (technologies.length === 0) {
      notify('Please add at least one technology.', 'error');
      return;
    }

    const record = {
      id: editing.isNew ? slugId('proj') : editing.id,
      title: editing.title.trim(),
      shortTitle: editing.shortTitle.trim() || editing.title.trim(),
      primaryCategory: editing.categories[0],
      categories: editing.categories,
      visualType: editing.visualType,
      image: editing.image.trim(),
      shortDescription: editing.shortDescription.trim(),
      technologies,
      githubUrl: editing.githubUrl.trim(),
      liveUrl: editing.liveUrl.trim(),
      overview: editing.overview.trim() || editing.shortDescription.trim(),
      problemStatement:
        editing.problemStatement.trim() || 'Problem statement not yet added.',
      proposedSolution:
        editing.proposedSolution.trim() || 'Proposed solution not yet added.',
      keyFeatures: linesToArray(editing.keyFeaturesText),
      contributions: linesToArray(editing.contributionsText),
      challenges: linesToArray(editing.challengesText),
      screenshots: [
        {
          visualType: editing.visualType,
          src: editing.image.trim(),
          caption:
            editing.screenshotCaption.trim() || `${editing.title.trim()} preview`,
        },
      ],
      hidden: editing.isNew ? false : Boolean(editing.hidden),
    };

    const res = await updateSection('projects', (prev) =>
      editing.isNew
        ? [record, ...prev]
        : prev.map((item) => (item.id === record.id ? record : item))
    );

    if (res.ok) {
      notify(editing.isNew ? 'Project added.' : 'Project updated.');
      setEditing(null);
    } else {
      notify(res.error, 'error');
    }
  };

  const handleToggleHidden = async (proj) => {
    const nextHidden = !Boolean(proj.hidden);
    const res = await updateSection('projects', (prev) =>
      prev.map((item) =>
        item.id === proj.id ? { ...item, hidden: nextHidden } : item
      )
    );
    if (res.ok) {
      notify(
        nextHidden
          ? `"${proj.shortTitle || proj.title}" is now hidden from the public portfolio.`
          : `"${proj.shortTitle || proj.title}" is now visible on the public portfolio.`
      );
    } else {
      notify(res.error, 'error');
    }
  };

  const handleDelete = (proj) => {
    confirmDelete({
      title: `Delete "${proj.shortTitle || proj.title}"?`,
      message: 'This will remove the project card and its details modal from your portfolio.',
      onConfirm: async () => {
        const res = await updateSection('projects', (prev) =>
          prev.filter((item) => item.id !== proj.id)
        );
        if (res.ok) notify('Project deleted.');
        else notify(res.error, 'error');
      },
    });
  };

  return (
    <SectionCard
      title="Featured Projects"
      subtitle="Add, edit, or delete projects including modal details, GitHub URLs, and live links."
      action={
        <PrimaryButton onClick={startAdd}>
          <Plus className="h-3.5 w-3.5" />
          Add Project
        </PrimaryButton>
      }
    >
      {editing && (
        <form
          onSubmit={handleSave}
          className="mb-6 space-y-4 rounded-2xl border border-violet-400/30 bg-violet-500/[0.05] p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-semibold text-white">
              {editing.isNew ? 'Add New Project' : 'Edit Project'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              aria-label="Cancel editing"
              className="text-[#8e90a8] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Project Title" required>
              <Input
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </Field>
            <Field label="Visual Artwork Style">
              <Select
                value={editing.visualType}
                onChange={(e) =>
                  setEditing({ ...editing, visualType: e.target.value })
                }
              >
                {VISUAL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <Field label="Categories" required>
            <div className="flex flex-wrap gap-3 pt-1">
              {CATEGORY_OPTIONS.map((cat) => (
                <label
                  key={cat}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#0a0b13] px-3 py-1.5 text-xs text-[#d2d3e2]"
                >
                  <input
                    type="checkbox"
                    checked={editing.categories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="h-3.5 w-3.5 accent-violet-500"
                  />
                  {cat}
                </label>
              ))}
            </div>
          </Field>

          <Field label="Short Description" required>
            <TextArea
              rows={2}
              value={editing.shortDescription}
              onChange={(e) =>
                setEditing({ ...editing, shortDescription: e.target.value })
              }
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Technologies" hint="Comma-separated" required>
              <Input
                value={editing.technologiesText}
                onChange={(e) =>
                  setEditing({ ...editing, technologiesText: e.target.value })
                }
              />
            </Field>
            <Field label="GitHub Repository URL">
              <Input
                placeholder="https://github.com/..."
                value={editing.githubUrl}
                onChange={(e) =>
                  setEditing({ ...editing, githubUrl: e.target.value })
                }
              />
            </Field>
            <Field label="Live Demo URL">
              <Input
                placeholder="https://..."
                value={editing.liveUrl}
                onChange={(e) => setEditing({ ...editing, liveUrl: e.target.value })}
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Custom Image URL (Optional)" hint="Overrides vector artwork when set">
              <Input
                placeholder="https://... or /images/project.png"
                value={editing.image}
                onChange={(e) => setEditing({ ...editing, image: e.target.value })}
              />
            </Field>
            <Field label="Preview Caption">
              <Input
                value={editing.screenshotCaption}
                onChange={(e) =>
                  setEditing({ ...editing, screenshotCaption: e.target.value })
                }
              />
            </Field>
          </div>

          <Field label="Project Overview">
            <TextArea
              rows={2}
              value={editing.overview}
              onChange={(e) => setEditing({ ...editing, overview: e.target.value })}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Problem Statement">
              <TextArea
                rows={2}
                value={editing.problemStatement}
                onChange={(e) =>
                  setEditing({ ...editing, problemStatement: e.target.value })
                }
              />
            </Field>
            <Field label="Proposed Solution">
              <TextArea
                rows={2}
                value={editing.proposedSolution}
                onChange={(e) =>
                  setEditing({ ...editing, proposedSolution: e.target.value })
                }
              />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Key Features" hint="One per line">
              <TextArea
                rows={3}
                value={editing.keyFeaturesText}
                onChange={(e) =>
                  setEditing({ ...editing, keyFeaturesText: e.target.value })
                }
              />
            </Field>
            <Field label="My Contributions" hint="One per line">
              <TextArea
                rows={3}
                value={editing.contributionsText}
                onChange={(e) =>
                  setEditing({ ...editing, contributionsText: e.target.value })
                }
              />
            </Field>
            <Field label="Challenges Faced" hint="One per line">
              <TextArea
                rows={3}
                value={editing.challengesText}
                onChange={(e) =>
                  setEditing({ ...editing, challengesText: e.target.value })
                }
              />
            </Field>
          </div>

          <div className="flex items-center gap-2.5">
            <PrimaryButton type="submit">
              <Save className="h-3.5 w-3.5" />
              Save Project
            </PrimaryButton>
            <SecondaryButton onClick={() => setEditing(null)}>Cancel</SecondaryButton>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {data.projects.map((proj) => {
          const isHidden = Boolean(proj.hidden);
          return (
            <div
              key={proj.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-opacity ${
                isHidden
                  ? 'border-dashed border-amber-400/30 bg-white/[0.015] opacity-75'
                  : 'border-white/[0.08] bg-white/[0.02]'
              }`}
            >
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-1.5">
                  {proj.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 text-[10.5px] font-medium text-violet-200"
                    >
                      {cat}
                    </span>
                  ))}
                  {isHidden && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/12 px-2 py-0.5 text-[10.5px] font-medium text-amber-200">
                      <EyeOff className="h-2.5 w-2.5" />
                      Hidden
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {proj.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a2a4bb]">
                  {proj.shortDescription}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[11px] text-[#c6c8d8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3.5">
                <SecondaryButton onClick={() => startEdit(proj)}>
                  <Pencil className="h-3 w-3" />
                  Edit
                </SecondaryButton>
                <button
                  type="button"
                  onClick={() => handleToggleHidden(proj)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isHidden
                      ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200 hover:border-emerald-300/60 hover:bg-emerald-500/20 hover:text-emerald-100'
                      : 'border-amber-400/30 bg-amber-500/10 text-amber-200 hover:border-amber-300/55 hover:bg-amber-500/18 hover:text-amber-100'
                  }`}
                >
                  {isHidden ? (
                    <>
                      <Eye className="h-3 w-3" />
                      Show
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3 w-3" />
                      Hide
                    </>
                  )}
                </button>
                <DangerButton onClick={() => handleDelete(proj)}>
                  <Trash2 className="h-3 w-3" />
                  Delete
                </DangerButton>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
