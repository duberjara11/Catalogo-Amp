'use client';

import { AVAILABLE_COLORS } from '@/lib/constants';

interface ColorSelectorProps {
  selected: string[];
  onToggle: (color: string) => void;
}

export default function ColorSelector({ selected, onToggle }: ColorSelectorProps) {
  return (
    <div>
      <label className="block text-dark-300 text-sm font-medium mb-3">
        Colores disponibles
      </label>
      <div className="flex flex-wrap gap-2">
        {AVAILABLE_COLORS.map((color) => (
          <button
            key={color.name}
            type="button"
            onClick={() => onToggle(color.name)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selected.includes(color.name)
                ? 'bg-white text-dark-900'
                : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
            }`}
          >
            <span
              className="w-4 h-4 rounded-full border border-dark-600"
              style={{ backgroundColor: color.value }}
            />
            {color.name}
          </button>
        ))}
      </div>
    </div>
  );
}
