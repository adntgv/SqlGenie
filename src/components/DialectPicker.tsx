'use client';

import { SQLDialect, DIALECT_OPTIONS } from '@/lib/types';

interface Props {
  value: SQLDialect;
  onChange: (dialect: SQLDialect) => void;
}

export default function DialectPicker({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {DIALECT_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            value === opt.value
              ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20'
              : 'bg-dark-600 text-dark-200 hover:bg-dark-500 hover:text-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
