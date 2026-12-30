import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Trash2, X } from 'lucide-react';

export function Field({ label, hint, error, required = false, children }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium tracking-wide text-[#c8c9db]">
        {label}
        {required && <span className="ml-1 text-violet-300">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[11.5px] text-[#7f8198]">{hint}</p>}
      {error && <p className="text-xs text-rose-300">{error}</p>}
    </div>
  );
}

export function Input({ className = '', ...props }) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-white/10 bg-[#0a0b13] px-3.5 py-2.5 text-sm text-white placeholder-[#686a82] transition-colors focus:border-violet-400/70 focus:outline-none disabled:opacity-50 ${className}`}
    />
  );
}

export function TextArea({ className = '', rows = 3, ...props }) {
  return (
    <textarea
      rows={rows}
      {...props}
      className={`w-full resize-y rounded-xl border border-white/10 bg-[#0a0b13] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder-[#686a82] transition-colors focus:border-violet-400/70 focus:outline-none ${className}`}
    />
  );
}

export function Select({ className = '', children, ...props }) {
  return (
    <select
      {...props}
      className={`w-full rounded-xl border border-white/10 bg-[#0a0b13] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-violet-400/70 focus:outline-none ${className}`}
    >
      {children}
    </select>
  );
}

export function SectionCard({ title, subtitle, action, children }) {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6">
      {(title || action) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.07] pb-4">
          <div>
            {title && (
              <h2 className="font-display text-lg font-semibold text-white">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-xs leading-relaxed text-[#9597ae] sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function PrimaryButton({ className = '', children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.65)] transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-55 sm:text-sm ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ className = '', children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#d7d8e6] transition-colors hover:border-violet-400/45 hover:bg-violet-500/12 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

export function DangerButton({ className = '', children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 transition-colors hover:border-rose-400/55 hover:bg-rose-500/20 hover:text-rose-100 ${className}`}
    >
      {children}
    </button>
  );
}

export function Toast({ toast, onDismiss }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role={toast.type === 'error' ? 'alert' : 'status'}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className={`fixed right-5 bottom-5 z-[90] flex max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-2xl backdrop-blur-xl ${
            toast.type === 'error'
              ? 'border-rose-400/35 bg-[#1b0e14]/95 text-rose-100'
              : 'border-emerald-400/35 bg-[#0c1a16]/95 text-emerald-100'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
          )}
          <p className="flex-1 leading-snug">{toast.message}</p>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="text-white/60 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ConfirmDialog({ dialog, onCancel, onConfirm }) {
  return (
    <AnimatePresence>
      {dialog && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-white/12 bg-[#10111d] p-6 shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-400/30 bg-rose-500/12 text-rose-300">
                <Trash2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {dialog.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a3ba]">
                  {dialog.message}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <SecondaryButton onClick={onCancel}>Cancel</SecondaryButton>
              <button
                type="button"
                onClick={onConfirm}
                className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
              >
                {dialog.confirmLabel || 'Delete'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function slugId(prefix = 'item') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function linesToArray(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function commaToArray(text) {
  return String(text || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}
