'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface TagInputProps {
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
}

export default function TagInput({ tags, onAdd, onRemove }: TagInputProps) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() && !tags.includes(input.trim().toLowerCase())) {
      onAdd(input.trim().toLowerCase());
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="bg-dark-900 rounded-2xl p-6">
      <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
        Etiquetas
      </h3>

      <div className="flex gap-3 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
          placeholder="Agregar etiqueta..."
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-4 py-3 bg-white text-dark-900 font-semibold rounded-xl hover:bg-dark-100 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-2 px-3 py-1 bg-dark-800 text-dark-300 rounded-lg text-sm"
          >
            #{tag}
            <button
              type="button"
              onClick={() => onRemove(tag)}
              className="hover:text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
