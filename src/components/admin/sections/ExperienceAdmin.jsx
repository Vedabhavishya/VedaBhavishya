import { useState } from 'react';
import { Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import {
  DangerButton,
  Field,
  Input,
  PrimaryButton,
  SecondaryButton,
  SectionCard,
  TextArea,
  commaToArray,
  linesToArray,
  slugId,
} from '../AdminUI';

const EMPTY_EXP = {
  id: '',
  position: '',
  organization: '',
  orgInitials: '',
  type: 'Internship',
  duration: '',
  durationIsPlaceholder: false,
  summary: '',
  responsibilitiesText: '',
  technologiesText: '',
};

export default function ExperienceAdmin({ notify, confirmDelete }) {
  const { data, updateSection } = usePortfolio();
  const [editing, setEditing] = useState(null);

  const startAdd = () => setEditing({ ...EMPTY_EXP, isNew: true });

  const startEdit = (exp) =>
    setEditing({
      id: exp.id,
      position: exp.position,
      organization: exp.organization,
      orgInitials: exp.orgInitials || '',
      type: exp.type || 'Internship',
      duration: exp.duration || '',
      durationIsPlaceholder: Boolean(exp.durationIsPlaceholder),
      summary: exp.summary || '',
      responsibilitiesText: (exp.responsibilities || []).join('\n'),
      technologiesText: (exp.technologies || []).join(', '),
      isNew: false,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing.position.trim() || !editing.organization.trim()) {
      notify('Position and organization are required.', 'error');
      return;
    }
    const responsibilities = linesToArray(editing.responsibilitiesText);
    if (responsibilities.length === 0) {
      notify('Please add at least one responsibility line.', 'error');
      return;
    }

    const record = {
      id: editing.isNew ? slugId('exp') : editing.id,
      position: editing.position.trim(),
      organization: editing.organization.trim(),
      orgInitials:
        editing.orgInitials.trim().toUpperCase() ||
        editing.organization.trim().slice(0, 2).toUpperCase(),
      type: editing.type.trim() || 'Internship',
      duration: editing.duration.trim() || 'Duration: Add dates',
      durationIsPlaceholder: editing.durationIsPlaceholder,
      summary: editing.summary.trim() || responsibilities[0],
      responsibilities,
      technologies: commaToArray(editing.technologiesText),
    };

    const res = await updateSection('experiences', (prev) =>
      editing.isNew
        ? [record, ...prev]
        : prev.map((item) => (item.id === record.id ? record : item))
    );

    if (res.ok) {
      notify(editing.isNew ? 'Experience added.' : 'Experience updated.');
      setEditing(null);
    } else {
      notify(res.error, 'error');
    }
  };

  const handleDelete = (exp) => {
    confirmDelete({
      title: `Delete "${exp.position}"?`,
      message: `This will remove your role at ${exp.organization} from the timeline.`,
      onConfirm: async () => {
        const res = await updateSection('experiences', (prev) =>
          prev.filter((item) => item.id !== exp.id)
        );
        if (res.ok) notify('Experience deleted.');
        else notify(res.error, 'error');
      },
    });
  };

  return (
    <SectionCard
      title="Experience & Internships"
      subtitle="Manage timeline roles, responsibilities, dates, and technologies used."
      action={
        <PrimaryButton onClick={startAdd}>
          <Plus className="h-3.5 w-3.5" />
          Add Experience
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
              {editing.isNew ? 'Add Experience' : 'Edit Experience'}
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Position / Title" required>
              <Input
                value={editing.position}
                onChange={(e) => setEditing({ ...editing, position: e.target.value })}
              />
            </Field>
            <Field label="Organization" required>
              <Input
                value={editing.organization}
                onChange={(e) =>
                  setEditing({ ...editing, organization: e.target.value })
                }
              />
            </Field>
            <Field label="Initials Badge">
              <Input
                maxLength={3}
                placeholder="e.g. IS"
                value={editing.orgInitials}
                onChange={(e) =>
                  setEditing({ ...editing, orgInitials: e.target.value })
                }
              />
            </Field>
            <Field label="Role Type">
              <Input
                placeholder="Internship"
                value={editing.type}
                onChange={(e) => setEditing({ ...editing, type: e.target.value })}
              />
            </Field>
            <Field label="Duration">
              <Input
                placeholder="e.g. May 2025 – Jul 2025"
                value={editing.duration}
                onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
              />
            </Field>
            <Field label="Display Style">
              <label className="mt-2.5 flex items-center gap-2 text-xs text-[#c5c6d8]">
                <input
                  type="checkbox"
                  checked={editing.durationIsPlaceholder}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      durationIsPlaceholder: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-violet-500"
                />
                Mark duration as placeholder
              </label>
            </Field>
          </div>

          <Field
            label="Responsibilities"
            hint="One bullet point per line."
            required
          >
            <TextArea
              rows={4}
              value={editing.responsibilitiesText}
              onChange={(e) =>
                setEditing({ ...editing, responsibilitiesText: e.target.value })
              }
            />
          </Field>

          <Field label="Technologies Used" hint="Comma-separated list.">
            <Input
              value={editing.technologiesText}
              onChange={(e) =>
                setEditing({ ...editing, technologiesText: e.target.value })
              }
            />
          </Field>

          <div className="flex items-center gap-2.5">
            <PrimaryButton type="submit">
              <Save className="h-3.5 w-3.5" />
              Save Experience
            </PrimaryButton>
            <SecondaryButton onClick={() => setEditing(null)}>Cancel</SecondaryButton>
          </div>
        </form>
      )}

      <div className="space-y-3.5">
        {data.experiences.map((exp) => (
          <div
            key={exp.id}
            className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-violet-400/25 bg-violet-500/12 px-2.5 py-0.5 text-[11px] font-medium text-violet-200">
                  {exp.type}
                </span>
                <span className="text-xs font-medium text-blue-300">
                  {exp.organization}
                </span>
                <span className="text-xs text-[#7f8198]">• {exp.duration}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-white">
                {exp.position}
              </h3>
              <ul className="space-y-1 text-xs leading-relaxed text-[#a9abc2]">
                {exp.responsibilities.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <SecondaryButton onClick={() => startEdit(exp)}>
                <Pencil className="h-3 w-3" />
                Edit
              </SecondaryButton>
              <DangerButton onClick={() => handleDelete(exp)}>
                <Trash2 className="h-3 w-3" />
                Delete
              </DangerButton>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
