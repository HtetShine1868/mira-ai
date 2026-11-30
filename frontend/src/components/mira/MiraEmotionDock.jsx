import { useState } from 'react';
import { EMOTIONS } from './emotions';

export default function MiraEmotionDock({ value, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="mb-1 flex max-w-[230px] flex-col items-end gap-1"
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="rounded-full border border-slate-300/80 bg-white/95 px-2 py-1 text-[10px] font-medium text-slate-600 shadow-sm"
      >
        {open ? 'Hide emotions' : 'Emotions'}
      </button>
      {open && (
        <div className="flex flex-wrap justify-end gap-1">
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-pressed={value == null}
            className={`rounded-full border px-2 py-1 text-[10px] font-medium ${
              value == null
                ? 'border-slate-800 bg-slate-800 text-white'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            Live
          </button>
          {EMOTIONS.map((emotion) => (
            <button
              key={emotion}
              type="button"
              onClick={() => onChange(emotion)}
              aria-pressed={value === emotion}
              className={`rounded-full border px-2 py-1 text-[10px] font-medium ${
                value === emotion
                  ? 'border-slate-800 bg-slate-800 text-white'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {emotion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
