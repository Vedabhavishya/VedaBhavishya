import { useRef, useState } from 'react';
import { Download, FileText, RotateCcw, Upload } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { DangerButton, SecondaryButton, SectionCard } from '../AdminUI';

const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB server upload limit

function formatBytes(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResumeAdmin({ notify, confirmDelete }) {
  const {
    data: { profile },
    uploadResumeFile,
    restoreDefaultResume,
  } = usePortfolio();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const processFile = async (file) => {
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      notify('Only PDF files (.pdf) are supported for the resume.', 'error');
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      notify('PDF must be under 10 MB.', 'error');
      return;
    }

    setUploading(true);
    const res = await uploadResumeFile(file);
    setUploading(false);

    if (res.ok) {
      notify(`Resume uploaded as "${file.name}". Live for every visitor immediately!`);
    } else {
      notify(res.error, 'error');
    }
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleRestoreDefault = () => {
    confirmDelete({
      title: 'Restore default resume?',
      message:
        'This will delete the uploaded PDF from the server and revert to the default bundled resume PDF.',
      confirmLabel: 'Restore Default',
      onConfirm: async () => {
        const res = await restoreDefaultResume();
        if (res.ok) notify('Restored default resume PDF.');
        else notify(res.error, 'error');
      },
    });
  };

  return (
    <SectionCard
      title="Resume Management"
      subtitle="Upload a PDF to the server to immediately replace every Download Resume button for all visitors."
    >
      {/* Current Resume Card */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-200">
            <FileText className="h-6 w-6" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-sm font-semibold text-white">
                {profile.resumeFileName}
              </p>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-medium ${
                  profile.resumeIsCustom
                    ? 'border border-emerald-400/30 bg-emerald-500/12 text-emerald-200'
                    : 'border border-white/12 bg-white/[0.04] text-[#b4b5c9]'
                }`}
              >
                {profile.resumeIsCustom ? 'Stored on server' : 'Default bundled PDF'}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#8f91a8]">
              {profile.resumeSize > 0 ? `${formatBytes(profile.resumeSize)} • ` : ''}
              {profile.resumeUpdatedAt
                ? `Updated ${new Date(profile.resumeUpdatedAt).toLocaleString()}`
                : 'Serving /Veda_Bhavishya_Gudivaka_Resume.pdf'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-4 py-2 text-xs font-semibold text-violet-100 transition-colors hover:bg-violet-500/25 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Download Current
          </a>
          {profile.resumeIsCustom && (
            <DangerButton onClick={handleRestoreDefault}>
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Default
            </DangerButton>
          )}
        </div>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          processFile(e.dataTransfer.files?.[0]);
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
          dragging
            ? 'border-violet-400 bg-violet-500/10'
            : 'border-white/15 bg-[#0a0b13]/60 hover:border-violet-400/45'
        }`}
      >
        <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
          <Upload className="h-5 w-5" />
        </span>
        <p className="font-display text-sm font-semibold text-white">
          Drop your resume PDF here, or click to browse
        </p>
        <p className="mt-1 text-xs text-[#888aa1]">
          PDF only • Up to 10 MB • Saved on your server &amp; updated for every visitor
        </p>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => processFile(e.target.files?.[0])}
          className="hidden"
        />
        <SecondaryButton
          disabled={uploading}
          className="mt-4"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="h-3.5 w-3.5" />
          {uploading ? 'Uploading...' : 'Choose PDF File'}
        </SecondaryButton>
      </div>
    </SectionCard>
  );
}
