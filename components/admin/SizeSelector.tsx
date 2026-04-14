'use client';

import { AVAILABLE_SIZES } from '@/lib/constants';

interface SizeSelectorProps {
  selected: string[];
  onToggle: (size: string) => void;
}

export default function SizeSelector({ selected, onToggle }: SizeSelectorProps) {
  return (
    <div>
      <label className="block text-dark-300 text-sm font-medium mb-3">
        Tallas disponibles
      </label>
      <div className="flex flex-wrap gap-2">
        {AVAILABLE_SIZES.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onToggle(size)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selected.includes(size)
                ? 'bg-white text-dark-900'
                : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
