import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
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

const EMPTY_CERT = {
  id: '',
  title: '',
  issuer: '',
  issuerShort: '',
  category: '',
  date: '',
  dateIsPlaceholder: false,
  certificateUrl: '',
};

export default function CertificationsAdmin({ notify, confirmDelete }) {
  const { data, updateSection } = usePortfolio();
  const [editing, setEditing] = useState(null);
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const reorderCertifications = async (fromIndex, toIndex) => {
    if (
      fromIndex === null ||
      toIndex === null ||
      fromIndex === toIndex ||
      toIndex < 0 ||
      toIndex >= data.certifications.length
    ) {
      return;
    }
    const next = [...data.certifications];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    const res = await updateSection('certifications', next);
    if (res.ok) notify('Certification order updated.');
    else notify(res.error, 'error');
  };

  const startAdd = () => setEditing({ ...EMPTY_CERT, isNew: true });

  const startEdit = (cert) =>
    setEditing({
      id: cert.id,
      title: cert.title,
      issuer: cert.issuer,
      issuerShort: cert.issuerShort || '',
      category: cert.category || '',
      date: cert.date || '',
      dateIsPlaceholder: Boolean(cert.dateIsPlaceholder),
      certificateUrl: cert.certificateUrl || '',
      isNew: false,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing.title.trim() || !editing.issuer.trim()) {
      notify('Certification title and issuer are required.', 'error');
      return;
    }

    const record = {
      id: editing.isNew ? slugId('cert') : editing.id,
      title: editing.title.trim(),
      issuer: editing.issuer.trim(),
      issuerShort:
        editing.issuerShort.trim().toUpperCase() ||
        editing.issuer.trim().slice(0, 2).toUpperCase(),
      category: editing.category.trim() || 'Certificate',
      date: editing.date.trim() || 'Add completion date',
      dateIsPlaceholder: editing.dateIsPlaceholder,
      certificateUrl: editing.certificateUrl.trim(),
    };

    const res = await updateSection('certifications', (prev) =>
      editing.isNew
        ? [...prev, record]
        : prev.map((item) => (item.id === record.id ? record : item))
    );

    if (res.ok) {
      notify(
        editing.isNew ? 'Certification added.' : 'Certification updated.'
      );
      setEditing(null);
    } else {
      notify(res.error, 'error');
    }
  };

  const handleDelete = (cert) => {
    confirmDelete({
      title: `Delete "${cert.title}"?`,
      message: `This will remove the ${cert.issuer} certification from your portfolio.`,
      onConfirm: async () => {
        const res = await updateSection('certifications', (prev) =>
          prev.filter((item) => item.id !== cert.id)
        );
        if (res.ok) notify('Certification deleted.');
        else notify(res.error, 'error');
      },
    });
  };

  return (
    <SectionCard
      title="Certifications & Learning"
      subtitle="Add, edit, delete, or drag/use arrows to rearrange certifications on your portfolio."
      action={
        <PrimaryButton onClick={startAdd}>
          <Plus className="h-3.5 w-3.5" />
          Add Certification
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
              {editing.isNew ? 'Add Certification' : 'Edit Certification'}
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
            <Field label="Certification Title" required>
              <Input
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </Field>
            <Field label="Issuing Organization" required>
              <Input
                value={editing.issuer}
                onChange={(e) => setEditing({ ...editing, issuer: e.target.value })}
              />
            </Field>
            <Field label="Badge Initials">
              <Input
                maxLength={3}
                placeholder="e.g. NP"
                value={editing.issuerShort}
                onChange={(e) =>
                  setEditing({ ...editing, issuerShort: e.target.value })
                }
              />
            </Field>
            <Field label="Category">
              <Input
                placeholder="Data Analytics / Core CS"
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
              />
            </Field>
            <Field label="Completion Date">
              <Input
                placeholder="e.g. Mar 2025"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              />
            </Field>
            <Field label="Certificate URL">
              <Input
                placeholder="https://..."
                value={editing.certificateUrl}
                onChange={(e) =>
                  setEditing({ ...editing, certificateUrl: e.target.value })
                }
              />
            </Field>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#c5c6d8]">
            <input
              type="checkbox"
              checked={editing.dateIsPlaceholder}
              onChange={(e) =>
                setEditing({ ...editing, dateIsPlaceholder: e.target.checked })
              }
              className="h-4 w-4 accent-violet-500"
            />
            Mark date as placeholder
          </label>

          <div className="flex items-center gap-2.5">
            <PrimaryButton type="submit">
              <Save className="h-3.5 w-3.5" />
              Save Certification
            </PrimaryButton>
            <SecondaryButton onClick={() => setEditing(null)}>Cancel</SecondaryButton>
          </div>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.certifications.map((cert, index) => {
          const isDragging = dragIndex === index;
          const isDragOver = dragOverIndex === index && dragIndex !== index;
          return (
            <div
              key={cert.id}
              draggable
              onDragStart={(e) => {
                setDragIndex(index);
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', String(index));
              }}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                if (dragOverIndex !== index) setDragOverIndex(index);
              }}
              onDragLeave={() => {
                if (dragOverIndex === index) setDragOverIndex(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const from =
                  dragIndex !== null
                    ? dragIndex
                    : Number(e.dataTransfer.getData('text/plain'));
                reorderCertifications(from, index);
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                isDragging
                  ? 'scale-[0.98] border-violet-400/50 bg-violet-500/10 opacity-60'
                  : isDragOver
                    ? 'border-violet-400 bg-violet-500/[0.08] ring-1 ring-violet-400/40'
                    : 'border-white/[0.08] bg-white/[0.02]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10.5px] font-medium text-[#c2c4d6]">
                    {cert.category}
                  </span>

                  {/* Drag handle + arrow move buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => reorderCertifications(index, index - 1)}
                      aria-label={`Move ${cert.title} earlier`}
                      title="Move earlier"
                      className="rounded-lg border border-white/10 bg-white/[0.03] p-1 text-[#b4b5c9] transition-colors hover:border-violet-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === data.certifications.length - 1}
                      onClick={() => reorderCertifications(index, index + 1)}
                      aria-label={`Move ${cert.title} later`}
                      title="Move later"
                      className="rounded-lg border border-white/10 bg-white/[0.03] p-1 text-[#b4b5c9] transition-colors hover:border-violet-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <span
                      title="Drag to rearrange"
                      className="ml-0.5 cursor-grab rounded-lg p-1 text-[#787a92] active:cursor-grabbing hover:text-violet-300"
                    >
                      <GripVertical className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <h3 className="mt-2.5 font-display text-base font-semibold text-white">
                  {cert.title}
                </h3>
                <p className="text-xs font-medium text-blue-300">{cert.issuer}</p>
                <p className="mt-1 text-xs text-[#808299]">
                  #{index + 1} • {cert.date}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.07] pt-3.5">
                <SecondaryButton onClick={() => startEdit(cert)}>
                  <Pencil className="h-3 w-3" />
                  Edit
                </SecondaryButton>
                <DangerButton onClick={() => handleDelete(cert)}>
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
