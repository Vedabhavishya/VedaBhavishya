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
  Select,
  TextArea,
  commaToArray,
  slugId,
} from '../AdminUI';

const ICON_OPTIONS = ['Code2', 'Layout', 'Server', 'Database', 'Brain', 'BarChart3', 'Cpu', 'Wrench'];
const ACCENT_OPTIONS = ['violet', 'lavender', 'blue'];

const EMPTY_CATEGORY = {
  id: '',
  title: '',
  icon: 'Code2',
  accent: 'violet',
  skillsText: '',
};

export default function SkillsAdmin({ notify, confirmDelete }) {
  const { data, updateSection } = usePortfolio();
  const [editing, setEditing] = useState(null);

  const startAdd = () => setEditing({ ...EMPTY_CATEGORY, isNew: true });

  const startEdit = (cat) =>
    setEditing({
      id: cat.id,
      title: cat.title,
      icon: cat.icon,
      accent: cat.accent,
      skillsText: cat.skills.join(', '),
      isNew: false,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing.title.trim()) {
      notify('Category title is required.', 'error');
      return;
    }
    const parsedSkills = commaToArray(editing.skillsText);
    if (parsedSkills.length === 0) {
      notify('Please add at least one skill (comma-separated).', 'error');
      return;
    }

    const record = {
      id: editing.isNew ? slugId('skill') : editing.id,
      title: editing.title.trim(),
      icon: editing.icon,
      accent: editing.accent,
      skills: parsedSkills,
    };

    const res = await updateSection('skills', (prev) =>
      editing.isNew
        ? [...prev, record]
        : prev.map((item) => (item.id === record.id ? record : item))
    );

    if (res.ok) {
      notify(editing.isNew ? 'Skill category added.' : 'Skill category updated.');
      setEditing(null);
    } else {
      notify(res.error, 'error');
    }
  };

  const handleDelete = (cat) => {
    confirmDelete({
      title: `Delete "${cat.title}"?`,
      message: 'This will remove the entire skill category from your portfolio.',
      onConfirm: async () => {
        const res = await updateSection('skills', (prev) =>
          prev.filter((item) => item.id !== cat.id)
        );
        if (res.ok) notify(`Deleted "${cat.title}".`);
        else notify(res.error, 'error');
      },
    });
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Skill Categories"
        subtitle="Add, edit, or remove categorized skills shown in your Technical Toolkit."
        action={
          <PrimaryButton onClick={startAdd}>
            <Plus className="h-3.5 w-3.5" />
            Add Category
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
                {editing.isNew ? 'Add New Skill Category' : 'Edit Skill Category'}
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

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Category Title" required>
                <Input
                  placeholder="e.g. Cloud & DevOps"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                />
              </Field>
              <Field label="Icon">
                <Select
                  value={editing.icon}
                  onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                >
                  {ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Accent Color">
                <Select
                  value={editing.accent}
                  onChange={(e) => setEditing({ ...editing, accent: e.target.value })}
                >
                  {ACCENT_OPTIONS.map((ac) => (
                    <option key={ac} value={ac}>
                      {ac}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <Field
              label="Skills"
              hint="Comma-separated list (e.g. Java, Python, JavaScript)"
              required
            >
              <TextArea
                rows={2}
                value={editing.skillsText}
                onChange={(e) => setEditing({ ...editing, skillsText: e.target.value })}
              />
            </Field>

            <div className="flex items-center gap-2.5">
              <PrimaryButton type="submit">
                <Save className="h-3.5 w-3.5" />
                Save Category
              </PrimaryButton>
              <SecondaryButton onClick={() => setEditing(null)}>Cancel</SecondaryButton>
            </div>
          </form>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {data.skills.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {cat.title}
                    </h3>
                    <p className="text-[11px] text-[#7f8198]">
                      Icon: {cat.icon} • Accent: {cat.accent}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-xs text-[#d0d1df]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.07] pt-3.5">
                <SecondaryButton onClick={() => startEdit(cat)}>
                  <Pencil className="h-3 w-3" />
                  Edit
                </SecondaryButton>
                <DangerButton onClick={() => handleDelete(cat)}>
                  <Trash2 className="h-3 w-3" />
                  Delete
                </DangerButton>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
