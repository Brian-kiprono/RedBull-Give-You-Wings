import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { DisciplineItem } from '../data/redbullData';

interface DisciplineModalProps {
  discipline: DisciplineItem | null;
  onClose: () => void;
}

export function DisciplineModal({ discipline, onClose }: DisciplineModalProps) {
  useEffect(() => {
    if (!discipline) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [discipline, onClose]);

  if (!discipline) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discipline-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-xl border border-white/15 bg-[#090F1E] p-6 sm:p-8 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-medium text-slate-400">
              {discipline.index}. {discipline.category} · {discipline.location}
            </p>
            <h3
              id="discipline-modal-title"
              className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              {discipline.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close discipline details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 text-base leading-relaxed text-slate-300">
          {discipline.summary}
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-5">
          {discipline.specs.map((spec) => (
            <div key={spec.label}>
              <div className="text-xs text-slate-400">{spec.label}</div>
              <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-slate-300">
            <span className="text-slate-400">Featured Athletes: </span>
            <span className="font-medium text-white">{discipline.athleteLead}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-md bg-[#DB0A40] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B80835] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
