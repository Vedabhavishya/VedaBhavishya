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
  slugId,
} from '../AdminUI';

const EMPTY_EDU = {
  id: '',
  degree: '',
  institution: '',
  scoreLabel: 'CGPA',
  score: '',
  period: '',
  highlight: '',
};

export default function EducationAdmin({ notify, confirmDelete }) {
  const { data, updateSection } = usePortfolio();
  const [editing, setEditing] = useState(null);

  const startAdd = () => setEditing({ ...EMPTY_EDU, isNew: true });

  const startEdit = (edu) =>
    setEditing({
      id: edu.id,
      degree: edu.degree,
      institution: edu.institution,
      scoreLabel: edu.scoreLabel || 'Score',
      score: edu.score || '',
      period: edu.period || '',
      highlight: edu.highlight || '',
      isNew: false,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing.degree.trim() || !editing.institution.trim() || !editing.score.trim()) {
      notify('Degree, institution, and score are required.', 'error');
      return;
    }

    const record = {
      id: editing.isNew ? slugId('edu') : editing.id,
      degree: editing.degree.trim(),
      institution: editing.institution.trim(),
      scoreLabel: editing.scoreLabel.trim() || 'Score',
      score: editing.score.trim(),
      period: editing.period.trim() || 'Completed',
      highlight: editing.highlight.trim() || 'Academic Qualification',
    };

    const res = await updateSection('education', (prev) =>
      editing.isNew
        ? [record, ...prev]
        : prev.map((item) => (item.id === record.id ? record : item))
    );

    if (res.ok) {
      notify(editing.isNew ? 'Education entry added.' : 'Education entry updated.');
      setEditing(null);
    } else {
      notify(res.error, 'error');
    }
  };

  const handleDelete = (edu) => {
    confirmDelete({
      title: `Delete "${edu.degree}"?`,
      message: `This will remove ${edu.institution} from your academic timeline.`,
      onConfirm: async () => {
        const res = await updateSection('education', (prev) =>
          prev.filter((item) => item.id !== edu.id)
        );
        if (res.ok) notify('Education entry deleted.');
        else notify(res.error, 'error');
      },
    });
  };

  return (
    <SectionCard
      title="Education Timeline"
      subtitle="Add, edit, or remove academic qualifications and scores."
      action={
        <PrimaryButton onClick={startAdd}>
          <Plus className="h-3.5 w-3.5" />
          Add Education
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
              {editing.isNew ? 'Add Education' : 'Edit Education'}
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
            <Field label="Degree / Program" required>
              <Input
                value={editing.degree}
                onChange={(e) => setEditing({ ...editing, degree: e.target.value })}
              />
            </Field>
            <Field label="Institution" required>
              <Input
                value={editing.institution}
                onChange={(e) =>
                  setEditing({ ...editing, institution: e.target.value })
                }
              />
            </Field>
            <Field label="Score Label">
              <Input
                placeholder="CGPA / Percentage / Marks"
                value={editing.scoreLabel}
                onChange={(e) =>
                  setEditing({ ...editing, scoreLabel: e.target.value })
                }
              />
            </Field>
            <Field label="Score Value" required>
              <Input
                placeholder="9.56"
                value={editing.score}
                onChange={(e) => setEditing({ ...editing, score: e.target.value })}
              />
            </Field>
            <Field label="Period / Status">
              <Input
                placeholder="e.g. 2023 – 2027"
                value={editing.period}
                onChange={(e) => setEditing({ ...editing, period: e.target.value })}
              />
            </Field>
            <Field label="Category Label">
              <Input
                placeholder="Undergraduate Engineering"
                value={editing.highlight}
                onChange={(e) =>
                  setEditing({ ...editing, highlight: e.target.value })
                }
              />
            </Field>
          </div>

          <div className="flex items-center gap-2.5">
            <PrimaryButton type="submit">
              <Save className="h-3.5 w-3.5" />
              Save Education
            </PrimaryButton>
            <SecondaryButton onClick={() => setEditing(null)}>Cancel</SecondaryButton>
          </div>
        </form>
      )}

      <div className="space-y-3.5">
        {data.education.map((edu) => (
          <div
            key={edu.id}
            className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-[11px] font-medium tracking-wider text-violet-300 uppercase">
                {edu.highlight} • {edu.period}
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-white">
                {edu.degree}
              </h3>
              <p className="text-sm text-[#a1a3ba]">
                {edu.institution} — {edu.scoreLabel}:{' '}
                <strong className="text-white">{edu.score}</strong>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <SecondaryButton onClick={() => startEdit(edu)}>
                <Pencil className="h-3 w-3" />
                Edit
              </SecondaryButton>
              <DangerButton onClick={() => handleDelete(edu)}>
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
